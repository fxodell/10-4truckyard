# Truck Yard Survey App

A full-stack web application for conducting truck driver market research surveys. Built with FastAPI (backend) and React + Vite (frontend).

## Features

- **10-question survey** focused on truck parking needs in South Texas
- **Animated SVG character** guide with 5 different poses
- **Mobile-first design** with frosted glass aesthetic
- **SQLite database** for storing survey responses
- **Screen transitions** with running character animation

## Tech Stack

**Backend:**
- Python FastAPI
- SQLite with SQLAlchemy-style queries
- Pydantic for request validation
- CORS middleware enabled
- Uvicorn server

**Frontend:**
- React 18 with Vite
- React Router for navigation
- Custom CSS (no UI libraries)
- Google Font: Nunito

## Run Backend

Set the required admin credentials as environment variables, then start the server:

```bash
cd backend
pip install -r requirements.txt

# Set admin credentials (required for /api/results access)
export ADMIN_USERNAME="your-admin-username"
export ADMIN_PASSWORD="your-secure-password"

uvicorn main:app --reload --port 8000
```

If `ADMIN_USERNAME` or `ADMIN_PASSWORD` are not set, the `/api/results` endpoint will return `500 Server Error`.

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies API requests to the backend.

## View Responses (requires auth)

```bash
# Unauthorized request — should return 401:
curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/api/results
# Expected: 401

# Authorized request — should return 200 with JSON:
curl -u "your-admin-username:your-secure-password" http://localhost:8000/api/results
# Expected: 200 with JSON array of survey responses
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/survey` | Submit survey response (public) |
| GET | `/r/{campaign}` | Tracked redirect — logs click, 302 to `/` (public) |
| GET | `/api/qr-metrics` | QR click analytics (HTTP Basic Auth required) |
| GET | `/api/results` | Get all survey responses (HTTP Basic Auth required) |

## QR Campaign Tracking

Track how users find the survey by generating QR codes that point through a
tracked redirect endpoint.

### How It Works

1. Each printed QR code encodes a URL like:
   `https://10-4truckyard.com/r/flyer-001?location=gateA&medium=print&batch=2026-02`
2. When scanned, the server logs the click (campaign, location, medium, timestamp, etc.)
   and immediately redirects (302) to the survey homepage.
3. Admins can query aggregated metrics via `/api/qr-metrics`.

### Generate QR Codes

```bash
pip install "qrcode[pil]"

# Basic campaign QR
python scripts/generate_qr.py flyer-001

# With full tracking parameters
python scripts/generate_qr.py open-house \
  --location main-gate \
  --medium poster \
  --batch 2026-02

# Output: docs/qr-codes/<campaign>.png
```

### View Metrics

```bash
# All metrics
curl -u "$ADMIN_USERNAME:$ADMIN_PASSWORD" \
  https://10-4truckyard.com/api/qr-metrics

# Filter by campaign
curl -u "$ADMIN_USERNAME:$ADMIN_PASSWORD" \
  "https://10-4truckyard.com/api/qr-metrics?campaign=flyer-001"

# Filter by date range
curl -u "$ADMIN_USERNAME:$ADMIN_PASSWORD" \
  "https://10-4truckyard.com/api/qr-metrics?start_date=2026-02-01&end_date=2026-02-28"
```

### Privacy

- **No raw IP addresses** are stored. Client IPs are hashed with SHA-256 and a
  server-side salt (`IP_HASH_SALT` env var) before storage.
- Set `IP_HASH_SALT` to a unique, secret value in production.
- The `qr_clicks` table stores only: timestamp, campaign metadata, HTTP referrer,
  user-agent, and the IP hash.

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ADMIN_USERNAME` | Yes | HTTP Basic Auth username for admin endpoints |
| `ADMIN_PASSWORD` | Yes | HTTP Basic Auth password for admin endpoints |
| `IP_HASH_SALT` | Recommended | Salt for IP address hashing (default provided) |

## Project Structure

```
truck-yard-survey/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   ├── test_auth.py         # Auth tests
│   ├── test_qr_tracking.py  # QR tracking tests
│   └── survey.db           # SQLite database (auto-created)
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx          # Main app with routing
│       ├── index.css        # All styles and animations
│       ├── api.js           # API helper functions
│       ├── data/
│       │   └── questions.js # Survey questions data
│       ├── components/
│       │   ├── GirlCharacter.jsx  # Animated SVG character
│       │   ├── SpeechBubble.jsx
│       │   ├── ProgressBar.jsx
│       │   └── OptionButton.jsx
│       └── screens/
│           ├── Welcome.jsx
│           ├── QuestionScreen.jsx
│           ├── BreakScreen.jsx
│           ├── Part2Intro.jsx
│           ├── Q10Screen.jsx
│           └── FinalScreen.jsx
├── scripts/
│   └── generate_qr.py      # QR code generation CLI
├── docs/
│   └── qr-codes/            # Generated QR code PNGs
└── README.md
```

## Character Poses

The animated girl character has 5 poses:

1. **walk** - Walking animation (default for questions)
2. **run** - Running animation (screen transitions)
3. **thumbs** - Thumbs up celebration (after answering)
4. **excited** - Jumping excitement (Part 2 intro, Q10)
5. **point** - Pointing gesture (Welcome screen)
