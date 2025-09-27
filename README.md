# Project Management Tool

A full-stack project management tool with user authentication, project and task CRUD, and a modern React + Tailwind UI.

---

## Features

- User registration & login (JWT-based)
- Create, edit, delete projects
- Add, edit, delete tasks per project
- Project/task status tracking
- Responsive frontend (React + Vite + Tailwind)
- MongoDB backend (Node.js + Express + Mongoose)

## Setup Instructions

### Backend

1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and set values (see below)
4. Start dev server: `npm run dev`

#### Environment Variables (`backend/.env`)

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/pmtool
JWT_SECRET=your-strong-secret
JWT_EXPIRES_IN=7d
```

#### Seed Database

- Run: `npm run seed`

### Frontend

1. `cd frontend`
2. `npm install`
3. Start dev server: `npm run dev`
   - (If backend is not on localhost:5000, set `VITE_API_BASE` in `.env` or as an env var)

---

## Known Limitations

- No email verification or password reset
- No user roles/permissions (all users are project owners)
- Minimal input validation on frontend
- No file uploads or attachments
- No real-time updates (refresh to see changes)

---

## How to Share

- Push this folder structure to GitHub or GitLab
- Include this `README.md` at the root for easy onboarding

---

## API Overview

See backend `src/routes/` for all endpoints. Main routes:

- `/api/auth/register`, `/api/auth/login`
- `/api/projects` (CRUD)
- `/api/tasks` (CRUD by project)

---

For questions or contributions, open an issue or PR on your repository.
