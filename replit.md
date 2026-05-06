# Bluesky Messenger

Dark glassmorphism chat UI with video background, login screen, and FastAPI + PostgreSQL backend.

## Run & Operate

- Frontend: `npm run dev` → port 5000
- Backend: `uvicorn server:app --host 0.0.0.0 --port 8000 --reload` → port 8000
- DB schema: `schema.sql` (applied once via Replit DB tool)
- Demo users: `admin / admin123`, `demo / demo123`

## Stack

- React 19 + Vite, lucide-react, motion/react
- Pure CSS (no framework), Manrope font
- FastAPI + psycopg2, bcrypt, python-jose
- Replit PostgreSQL (env: DATABASE_URL)

## Where things live

```
server.py          — FastAPI backend (auth endpoints)
schema.sql         — DB schema (users + sessions)
src/
  App.jsx          — root, auth state, video background
  App.css          — all styles incl. liquid-glass + login
  data.js          — mock chat data
  components/
    LoginPage.jsx  — glassmorphism login screen
    Sidebar.jsx    — left panel with logout btn
    ChatWindow.jsx — chat panel
    ChatItem.jsx   — chat row
    Message.jsx    — message bubble
```

## Architecture decisions

- Token stored in localStorage; `/api/me` validates on load
- Vite proxies `/api` → `localhost:8000` (no CORS issues in dev)
- Passwords hashed with bcrypt (cost 12 default)
- Sessions table: simple token → user_id lookup (no JWT expiry)

## Product

Login screen → glassmorphism chat UI with dark video background, scrollable chat list, real-time message send.

## Gotchas

- Run `schema.sql` once before starting backend on a fresh DB
- Both workflows must be running: FastAPI backend + Start application
