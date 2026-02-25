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

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies API requests to the backend.

## View Responses

```
GET http://localhost:8000/api/results
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/survey` | Submit survey response |
| GET | `/api/results` | Get all survey responses |

## Project Structure

```
truck-yard-survey/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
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
└── README.md
```

## Character Poses

The animated girl character has 5 poses:

1. **walk** - Walking animation (default for questions)
2. **run** - Running animation (screen transitions)
3. **thumbs** - Thumbs up celebration (after answering)
4. **excited** - Jumping excitement (Part 2 intro, Q10)
5. **point** - Pointing gesture (Welcome screen)
