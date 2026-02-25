from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import sqlite3
import datetime
import os

# Get the directory where this script lives
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "survey.db")

app = FastAPI()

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
            q6 TEXT, q7 TEXT, q8 TEXT, q9 TEXT, q10 TEXT
        )
    """)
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


@app.post("/api/survey")
def submit_survey(data: SurveyResponse):
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        "INSERT INTO responses (submitted_at,q1,q2,q3,q4,q5,q6,q7,q8,q9,q10) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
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
        ),
    )
    conn.commit()
    conn.close()
    return {"status": "success", "message": "Thank you, Good Buddy!"}


@app.get("/api/results")
def get_results():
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
    ]
    return [dict(zip(keys, row)) for row in rows]
