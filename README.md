# JuaBase (Kuzana Brain) — Frontend Demo

This is a hackathon demo frontend for JuaBase (Kuzana Brain).

Tech stack:
- React + Vite
- React Router
- TailwindCSS
- Local JSON for mock data
- localStorage for auth (no backend)

Quick start:

1. Install deps

```bash
npm install
```

2. Run dev server

```bash
npm run dev
```

Demo flow:
- Open `http://localhost:5173`
- Signup or Login (email must match a user in `src/data/users.json` for login; signup auto-logs you in)
- Visit the dashboard and open Chat
- Chat responses are mocked locally (no external APIs)

Files of interest:
- `src/pages/*` — pages and routes
- `src/components/Sidebar.jsx` — dark sidebar
- `src/utils/auth.js` — localStorage fake auth
- `src/data/*` — mock JSON data

Design tokens are in `tailwind.config.cjs`.

This is demo-only code; not for production.
