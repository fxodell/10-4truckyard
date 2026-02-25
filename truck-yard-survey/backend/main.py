from fastapi import FastAPI, Depends, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from pydantic import BaseModel
from typing import Optional
import hashlib
import secrets
import sqlite3
import datetime
import os
from html import escape

# Get the directory where this script lives
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "survey.db")

app = FastAPI()
security = HTTPBasic()

ADMIN_USERNAME = os.environ.get("ADMIN_USERNAME", "")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "")
IP_HASH_SALT = os.environ.get("IP_HASH_SALT", "10-4-truckyard-default-salt")


def verify_admin(credentials: HTTPBasicCredentials = Depends(security)):
    if not ADMIN_USERNAME or not ADMIN_PASSWORD:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Server auth not configured",
        )
    username_ok = secrets.compare_digest(
        credentials.username.encode("utf-8"),
        ADMIN_USERNAME.encode("utf-8"),
    )
    password_ok = secrets.compare_digest(
        credentials.password.encode("utf-8"),
        ADMIN_PASSWORD.encode("utf-8"),
    )
    if not (username_ok and password_ok):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
            headers={"WWW-Authenticate": "Basic"},
        )
    return credentials.username

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def init_db():
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS responses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            submitted_at TEXT,
            q1 TEXT, q2 TEXT, q3 TEXT, q4 TEXT, q5 TEXT,
            q6 TEXT, q7 TEXT, q8 TEXT, q9 TEXT, q10 TEXT,
            contact_name TEXT, contact_email TEXT, contact_phone TEXT
        )
    """)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS qr_clicks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            clicked_at TEXT NOT NULL,
            campaign TEXT NOT NULL,
            location TEXT,
            medium TEXT,
            batch TEXT,
            referrer TEXT,
            user_agent TEXT,
            ip_hash TEXT
        )
    """)
    conn.execute("""
        CREATE INDEX IF NOT EXISTS idx_qr_clicks_campaign
        ON qr_clicks (campaign)
    """)
    # Backward-compatible migration for existing DBs.
    existing_columns = {
        row[1] for row in conn.execute("PRAGMA table_info(responses)").fetchall()
    }
    if "contact_name" not in existing_columns:
        conn.execute("ALTER TABLE responses ADD COLUMN contact_name TEXT")
    if "contact_email" not in existing_columns:
        conn.execute("ALTER TABLE responses ADD COLUMN contact_email TEXT")
    if "contact_phone" not in existing_columns:
        conn.execute("ALTER TABLE responses ADD COLUMN contact_phone TEXT")
    conn.commit()
    conn.close()


init_db()


class SurveyResponse(BaseModel):
    q1: Optional[str] = None
    q2: Optional[str] = None
    q3: Optional[str] = None
    q4: Optional[str] = None
    q5: Optional[str] = None  # comma-joined multi-select
    q6: Optional[str] = None
    q7: Optional[str] = None
    q8: Optional[str] = None
    q9: Optional[str] = None
    q10: Optional[str] = None
    contact_name: Optional[str] = None
    contact_email: Optional[str] = None
    contact_phone: Optional[str] = None


@app.post("/api/survey")
def submit_survey(data: SurveyResponse):
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        "INSERT INTO responses (submitted_at,q1,q2,q3,q4,q5,q6,q7,q8,q9,q10,contact_name,contact_email,contact_phone) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        (
            datetime.datetime.utcnow().isoformat(),
            data.q1,
            data.q2,
            data.q3,
            data.q4,
            data.q5,
            data.q6,
            data.q7,
            data.q8,
            data.q9,
            data.q10,
            data.contact_name,
            data.contact_email,
            data.contact_phone,
        ),
    )
    conn.commit()
    conn.close()
    return {"status": "success", "message": "Thank you, Good Buddy!"}


@app.get("/r/{campaign}")
def track_qr_click(
    campaign: str,
    request: Request,
    location: Optional[str] = None,
    medium: Optional[str] = None,
    batch: Optional[str] = None,
):
    referrer = request.headers.get("referer")
    user_agent = request.headers.get("user-agent")

    # Use X-Forwarded-For when behind a reverse proxy (nginx), fall back to
    # direct client IP otherwise. Never store the raw IP.
    client_ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip()
    if not client_ip and request.client:
        client_ip = request.client.host
    ip_hash = hashlib.sha256(
        (IP_HASH_SALT + client_ip).encode("utf-8")
    ).hexdigest()

    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        """INSERT INTO qr_clicks
           (clicked_at, campaign, location, medium, batch, referrer, user_agent, ip_hash)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            datetime.datetime.utcnow().isoformat(),
            campaign,
            location,
            medium,
            batch,
            referrer,
            user_agent,
            ip_hash,
        ),
    )
    conn.commit()
    conn.close()
    return RedirectResponse(url="/", status_code=302)


# TODO: For production hardening, add rate limiting to auth-protected endpoints.
# Consider slowapi (https://github.com/laurentS/slowapi) or a reverse-proxy
# rate limit (e.g. nginx limit_req_zone) to prevent brute-force credential
# guessing on /api/results and /api/qr-metrics.
@app.get("/api/qr-metrics")
def get_qr_metrics(
    admin: str = Depends(verify_admin),
    campaign: Optional[str] = None,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
):
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    conditions = []
    params = []
    if campaign:
        conditions.append("campaign = ?")
        params.append(campaign)
    if start_date:
        conditions.append("clicked_at >= ?")
        params.append(start_date)
    if end_date:
        conditions.append("clicked_at <= ?")
        params.append(end_date)

    where = ("WHERE " + " AND ".join(conditions)) if conditions else ""

    total = conn.execute(
        f"SELECT COUNT(*) AS cnt FROM qr_clicks {where}", params
    ).fetchone()["cnt"]

    by_campaign = conn.execute(
        f"SELECT campaign, COUNT(*) AS clicks FROM qr_clicks {where} "
        "GROUP BY campaign ORDER BY clicks DESC",
        params,
    ).fetchall()

    # clicks_by_day: apply user filters AND limit to last 30 days
    day_where = where
    if day_where:
        day_where += " AND clicked_at >= date('now', '-30 days')"
    else:
        day_where = "WHERE clicked_at >= date('now', '-30 days')"

    by_day = conn.execute(
        f"SELECT date(clicked_at) AS day, COUNT(*) AS clicks FROM qr_clicks "
        f"{day_where} GROUP BY day ORDER BY day",
        params,
    ).fetchall()

    conn.close()

    return {
        "total_clicks": total,
        "clicks_by_campaign": [
            {"campaign": r["campaign"], "clicks": r["clicks"]} for r in by_campaign
        ],
        "clicks_by_day": [
            {"day": r["day"], "clicks": r["clicks"]} for r in by_day
        ],
    }


# TODO: For production hardening, add rate limiting to this endpoint.
# Consider slowapi (https://github.com/laurentS/slowapi) or a reverse-proxy
# rate limit (e.g. nginx limit_req_zone) to prevent brute-force credential
# guessing.  Example with slowapi:
#   from slowapi import Limiter
#   limiter = Limiter(key_func=get_remote_address)
#   @app.get("/api/results")
#   @limiter.limit("10/minute")
#   def get_results(...):
@app.get("/api/results")
def get_results(admin: str = Depends(verify_admin)):
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute(
        "SELECT * FROM responses ORDER BY submitted_at DESC"
    ).fetchall()
    conn.close()
    keys = [
        "id",
        "submitted_at",
        "q1",
        "q2",
        "q3",
        "q4",
        "q5",
        "q6",
        "q7",
        "q8",
        "q9",
        "q10",
        "contact_name",
        "contact_email",
        "contact_phone",
    ]
    return [dict(zip(keys, row)) for row in rows]


@app.get("/admin/responses", response_class=HTMLResponse)
def view_responses_table(admin: str = Depends(verify_admin)):
    conn = sqlite3.connect(DB_PATH)
    rows = conn.execute(
        """SELECT id, submitted_at, q1, q2, q3, q4, q5, q6, q7, q8, q9, q10,
                  contact_name, contact_email, contact_phone
           FROM responses
           ORDER BY submitted_at DESC"""
    ).fetchall()
    conn.close()

    row_html = []
    for row in rows:
        cells = []
        for value in row:
            safe = escape(str(value)) if value is not None else "&mdash;"
            cells.append(f"<td>{safe}</td>")
        row_html.append("<tr>" + "".join(cells) + "</tr>")

    table_rows = "".join(row_html) if row_html else (
        "<tr><td colspan='15' style='text-align:center;'>No responses yet.</td></tr>"
    )

    return f"""
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Survey Responses</title>
    <style>
      body {{ font-family: Arial, sans-serif; margin: 24px; color: #222; }}
      h1 {{ margin: 0 0 12px; }}
      .hint {{ margin: 0 0 20px; color: #666; }}
      table {{ border-collapse: collapse; width: 100%; font-size: 13px; }}
      th, td {{ border: 1px solid #ddd; padding: 8px; vertical-align: top; }}
      th {{ position: sticky; top: 0; background: #f8f8f8; text-align: left; }}
      .wrap {{ overflow-x: auto; border: 1px solid #eee; }}
    </style>
  </head>
  <body>
    <h1>Truck Yard Survey Responses</h1>
    <p class="hint">Authenticated view. Total responses: {len(rows)}</p>
    <div class="wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Submitted At</th><th>Q1</th><th>Q2</th><th>Q3</th>
            <th>Q4</th><th>Q5</th><th>Q6</th><th>Q7</th><th>Q8</th>
            <th>Q9</th><th>Q10</th><th>Name</th><th>Email</th><th>Phone</th>
          </tr>
        </thead>
        <tbody>{table_rows}</tbody>
      </table>
    </div>
  </body>
</html>
"""
