# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

10-4 Truck Yard Survey — a full-stack web app for conducting truck driver market research surveys about South Texas truck parking needs. Mobile-first design with an animated SVG character guide.

## Development Commands

### Backend (FastAPI + SQLite)
```bash
cd truck-yard-survey/backend
pip install -r requirements.txt
export ADMIN_USERNAME="your-admin" ADMIN_PASSWORD="your-pass"
uvicorn main:app --reload --port 8000
```

### Frontend (React 18 + Vite)
```bash
cd truck-yard-survey/frontend
npm install
npm run dev          # Dev server at http://localhost:5173
npm run build        # Production build → dist/
```

### Tests
```bash
cd truck-yard-survey/backend
python test_auth.py
python test_qr_tracking.py
```
Tests use FastAPI's TestClient. No frontend test framework is configured.

### QR Code Generation
```bash
pip install "qrcode[pil]"
python truck-yard-survey/scripts/generate_qr.py flyer-001 --location gateA --medium print --batch 2026-02
# Output: truck-yard-survey/docs/qr-codes/flyer-001.png
```

## Architecture

All application code lives under `truck-yard-survey/`. The `docs/` at repo root holds project management files; `scratch/` is gitignored for experiments.

### Backend (`backend/main.py` — single file)
- **FastAPI** app with CORS middleware, no ORM — raw `sqlite3` queries against `survey.db`
- **Two tables**: `responses` (survey answers + optional contact info) and `qr_clicks` (campaign tracking with IP hashing)
- **Auth**: HTTP Basic Auth via `verify_admin()` dependency, credentials from env vars `ADMIN_USERNAME`/`ADMIN_PASSWORD`
- **Routes**: `POST /api/survey` (public), `GET /r/{campaign}` (public redirect with tracking), `GET /api/results` (admin), `GET /api/qr-metrics` (admin), `GET /admin/responses` (admin HTML table)

### Frontend (`frontend/src/`)
- **React 18** with React Router, custom CSS only (no UI library), Nunito font
- **App.jsx** is the root — manages `currentScreen`, `answers`, and screen transition state
- **Survey flow**: Welcome → Q1-Q5 (Part 1) → BreakScreen → Part2Intro → Q6-Q9 → Q10 (optional contact) → FinalScreen
- **Question data** lives in `data/questions.js` — each question defines type (`single`/`multi`), options, character dialogue, and next screen routing
- **GirlCharacter.jsx**: Animated SVG with 5 poses (walk, run, thumbs, excited, point)
- **Screen transitions**: `navigateTo()` in App.jsx triggers overlay animation with running character (380ms + 70ms timing)
- **Vite proxies** `/api/*` and `/r/*` to `http://127.0.0.1:8000`

### Deployment
- Systemd services: `10-4truckyard-backend.service` and `10-4truckyard-frontend.service`
- Backend env file: `/etc/10-4truckyard/backend.env`
- Both services run as user `mike`, backend on port 8000, frontend on port 5173

## Development Conventions

Per `.cursor/rules/guardrails.md`:
- Read `docs/CONTEXT.md` and `docs/TASKS.md` before editing
- Keep changes minimal and scoped; prefer small diffs and incremental commits
- After modifying logic, add tests or provide exact manual test steps
- Do not change architecture without adding an ADR to `docs/DECISIONS.md`
- Never edit generated, build, or vendor files
- If behavior changes, update `docs/CONTEXT.md`
- Put experiments in `/scratch` (gitignored), not the repo root
- Clean up trial files before finishing a task

## Styling

- All CSS in `frontend/src/index.css` — frosted glass aesthetic with blue gradient (#5B96CC → #2D5E8E), yellow accent (#FFE566)
- Max-width 480px centered layout, mobile-first
- CSS keyframe animations for screen transitions and character movement
