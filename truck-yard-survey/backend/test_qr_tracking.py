"""
Tests for QR tracking: redirect endpoint, DB writes, and metrics API.
Run: cd backend && python test_qr_tracking.py
"""
import os
import sys

os.environ["ADMIN_USERNAME"] = "testadmin"
os.environ["ADMIN_PASSWORD"] = "testpass123"
os.environ["IP_HASH_SALT"] = "test-salt"

from fastapi.testclient import TestClient
from main import app, DB_PATH
import sqlite3

client = TestClient(app, follow_redirects=False)
passed = 0
failed = 0


def check(name, condition, detail=""):
    global passed, failed
    if condition:
        passed += 1
        print(f"  PASS  {name}")
    else:
        failed += 1
        msg = f"  FAIL  {name}"
        if detail:
            msg += f" ({detail})"
        print(msg)


print("=== QR Tracking Tests ===\n")

# --- Redirect endpoint ---
print("-- Redirect endpoint --")

r = client.get("/r/test-campaign-001")
check("GET /r/{campaign} returns 302", r.status_code == 302, f"got {r.status_code}")
check("Redirect location is /", r.headers.get("location") == "/", f"got {r.headers.get('location')}")

r = client.get("/r/flyer-spring?location=gateA&medium=print&batch=2026-02")
check("GET /r/{campaign} with params returns 302", r.status_code == 302, f"got {r.status_code}")

# --- DB write verification ---
print("\n-- DB write verification --")

conn = sqlite3.connect(DB_PATH)
conn.row_factory = sqlite3.Row

rows = conn.execute("SELECT * FROM qr_clicks WHERE campaign = 'test-campaign-001'").fetchall()
check("Click written to DB", len(rows) == 1, f"expected 1 row, got {len(rows)}")

if rows:
    row = rows[0]
    check("clicked_at is set", row["clicked_at"] is not None)
    check("campaign is correct", row["campaign"] == "test-campaign-001")
    check("ip_hash is set", row["ip_hash"] is not None and len(row["ip_hash"]) > 0)

rows2 = conn.execute("SELECT * FROM qr_clicks WHERE campaign = 'flyer-spring'").fetchall()
check("Parameterized click written", len(rows2) == 1, f"expected 1 row, got {len(rows2)}")

if rows2:
    row2 = rows2[0]
    check("location param stored", row2["location"] == "gateA")
    check("medium param stored", row2["medium"] == "print")
    check("batch param stored", row2["batch"] == "2026-02")

conn.close()

# --- Metrics endpoint ---
print("\n-- Metrics endpoint --")

r = client.get("/api/qr-metrics")
check("No auth returns 401", r.status_code == 401, f"got {r.status_code}")

r = client.get("/api/qr-metrics", auth=("wrong", "wrong"))
check("Wrong creds returns 401", r.status_code == 401, f"got {r.status_code}")

r = client.get("/api/qr-metrics", auth=("testadmin", "testpass123"))
check("Correct auth returns 200", r.status_code == 200, f"got {r.status_code}")

data = r.json()
check("Has total_clicks", "total_clicks" in data)
check("Has clicks_by_campaign (list)", "clicks_by_campaign" in data and isinstance(data["clicks_by_campaign"], list))
check("Has clicks_by_day (list)", "clicks_by_day" in data and isinstance(data["clicks_by_day"], list))
check("total_clicks >= 2", data.get("total_clicks", 0) >= 2, f"got {data.get('total_clicks')}")

# Campaign filter
r = client.get("/api/qr-metrics?campaign=test-campaign-001", auth=("testadmin", "testpass123"))
filtered = r.json()
check("Campaign filter works", filtered.get("total_clicks") == 1, f"expected 1, got {filtered.get('total_clicks')}")

# --- Verify existing endpoints untouched ---
print("\n-- Existing endpoints --")

r = client.post("/api/survey", json={"q1": "test"})
check("POST /api/survey still public", r.status_code == 200, f"got {r.status_code}")

r = client.get("/api/results", auth=("testadmin", "testpass123"))
check("GET /api/results still works", r.status_code == 200, f"got {r.status_code}")
check("Results is a list", isinstance(r.json(), list))

# --- Cleanup test data ---
conn = sqlite3.connect(DB_PATH)
conn.execute("DELETE FROM qr_clicks WHERE campaign IN ('test-campaign-001', 'flyer-spring')")
conn.execute("DELETE FROM responses WHERE q1 = 'test' AND q2 IS NULL")
conn.commit()
conn.close()

print(f"\n{'='*40}")
print(f"Results: {passed} passed, {failed} failed")
sys.exit(1 if failed else 0)
