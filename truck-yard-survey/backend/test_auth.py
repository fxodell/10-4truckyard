"""
Minimal auth tests for /api/results.
Run: cd backend && python test_auth.py
Requires: pip install httpx (already a FastAPI test dependency)
"""
import os
import sys

# Set test credentials before importing the app
os.environ["ADMIN_USERNAME"] = "testadmin"
os.environ["ADMIN_PASSWORD"] = "testpass123"

from fastapi.testclient import TestClient
from main import app

client = TestClient(app)
passed = 0
failed = 0


def check(name, response, expected_status):
    global passed, failed
    if response.status_code == expected_status:
        passed += 1
        print(f"  PASS  {name} -> {response.status_code}")
    else:
        failed += 1
        print(f"  FAIL  {name} -> {response.status_code} (expected {expected_status})")


print("=== Auth tests for /api/results ===\n")

check(
    "No credentials returns 401",
    client.get("/api/results"),
    401,
)

check(
    "Wrong password returns 401",
    client.get("/api/results", auth=("testadmin", "wrongpass")),
    401,
)

check(
    "Wrong username returns 401",
    client.get("/api/results", auth=("wronguser", "testpass123")),
    401,
)

check(
    "Correct credentials returns 200",
    client.get("/api/results", auth=("testadmin", "testpass123")),
    200,
)

# Verify response is a JSON list
r = client.get("/api/results", auth=("testadmin", "testpass123"))
assert isinstance(r.json(), list), "Expected JSON list response"
print("  PASS  Response is a JSON list")
passed += 1

# Verify /api/survey is still public
check(
    "/api/survey POST is still public (no auth needed)",
    client.post("/api/survey", json={"q1": "test"}),
    200,
)

# Verify WWW-Authenticate header on 401
r = client.get("/api/results")
if r.headers.get("www-authenticate") == "Basic":
    print("  PASS  401 includes WWW-Authenticate: Basic header")
    passed += 1
else:
    print(f"  FAIL  Missing WWW-Authenticate header (got: {r.headers.get('www-authenticate')})")
    failed += 1

print(f"\n{'='*40}")
print(f"Results: {passed} passed, {failed} failed")
sys.exit(1 if failed else 0)
