# CampusFix

A simple full-stack web application where university students can **report
campus issues** (broken equipment, water leaks, Wi-Fi problems, etc.) and
admins can **manage** those reports.

Built as a beginner-friendly internship / learning project.

## Tech Stack

- **Frontend:** React + Vite, React Router, plain CSS
- **Backend:** Node.js + Express
- **Storage:** A plain JSON file (`backend/data/issues.json`) - no database
- **Containerization:** Docker + Docker Compose

## Project structure

```
campusfix/
├── docker-compose.yml
├── README.md
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── controllers/
│   │   ├── authController.js
│   │   └── issueController.js
│   ├── data/
│   │   └── issues.json
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── issueRoutes.js
│   ├── package.json
│   ├── README.md
│   └── server.js
└── frontend/
    ├── Dockerfile
    ├── .dockerignore
    ├── index.html
    ├── package.json
    ├── README.md
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── assets/
        │   ├── UniversityImage.jpg
        │   └── logo.png
        ├── components/
        │   ├── Footer.jsx
        │   ├── IssueCard.jsx
        │   ├── IssueForm.jsx
        │   ├── Navbar.jsx
        │   ├── StatCard.jsx
        │   └── StatusBadge.jsx
        ├── pages/
        │   ├── AboutPage.jsx
        │   ├── AdminDashboard.jsx
        │   ├── HomePage.jsx
        │   ├── LoginPage.jsx
        │   └── StudentDashboard.jsx
        ├── services/
        │   └── api.js
        └── styles/
            └── index.css
```

You can run CampusFix two ways:

- **Option A — Docker** (one command, no Node.js needed on your machine).
- **Option B — Locally with Node.js** (good for editing code with hot reload).

---

## Option A — Run with Docker (recommended)

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### Start everything

From the project root (where `docker-compose.yml` lives):

```bash
docker compose up --build
```

This will:

1. Build the **backend** image from `backend/Dockerfile`.
2. Build the **frontend** image from `frontend/Dockerfile`.
3. Start both containers in the same private network.

Then open:

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000

### Stopping the containers

In another terminal (or after pressing `Ctrl + C`):

```bash
# Stop and remove the containers (keeps the built images for next time)
docker compose down

# Or: stop without removing them
docker compose stop

# Start them again later without rebuilding
docker compose up
```

### How the ports work

```
                ┌──────────────────────┐
your browser    │ http://localhost:5173│ ──► frontend container (Vite, port 5173)
                └──────────────────────┘
                ┌──────────────────────┐
your browser    │ http://localhost:5000│ ──► backend container  (Express, port 5000)
                └──────────────────────┘
```

- `"5173:5173"` in `docker-compose.yml` means: take port **5173 on your computer** and forward it to port **5173 inside the frontend container**.
- Same idea for `"5000:5000"` and the backend.
- The React app runs in your browser. When it calls `fetch("http://localhost:5000/api/...")`, the request goes to your computer's port 5000, which Docker forwards into the backend container. That's why no code changes are needed for Docker.

### Where is my data?

Issues are stored in `backend/data/issues.json`. The compose file mounts that
folder into the backend container as a volume, so any issue you add through
the app will be saved on your computer and survive container restarts.

---

## Option B — Run locally with Node.js

If you'd rather develop with hot reload and no Docker:

### 1. Backend

```bash
cd backend
npm install
npm start
```

The backend runs on **http://localhost:5000**.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on **http://localhost:5173**.

---

## API endpoints

| Method | URL                  | Description           |
| ------ | -------------------- | --------------------- |
| GET    | /api/issues          | Get all issues        |
| GET    | /api/issues/:id      | Get a single issue    |
| POST   | /api/issues          | Create a new issue    |
| PUT    | /api/issues/:id      | Update an issue       |
| DELETE | /api/issues/:id      | Delete an issue       |
| POST   | /api/auth/login      | Simple demo login     |

## Demo login accounts

| Role    | Email                | Password    |
| ------- | -------------------- | ----------- |
| Student | student@campus.edu   | student123  |
| Admin   | admin@campus.edu     | admin123    |

> Authentication is **fake** and only meant for learning.
> Do not use this code as-is for a real application.

---

## Features

- **HomePage** — landing page with a hero image and "How it works" section.
- **LoginPage** — simple email/password form using the demo accounts.
- **StudentDashboard** — report a new issue and see all reported issues.
- **AdminDashboard** — stats with icons, filter by status, change status, delete issues.
- **AboutPage** — short description of the project.

## Notes

- All issue data is stored in `backend/data/issues.json`. You can open the
  file at any time to see what is being saved.
- No database, authentication library, TypeScript, Tailwind, or Redux is used,
  on purpose — this keeps the project simple and easy to read.
- Docker is configured for development mode (Vite dev server + Express).
  Production optimizations (multi-stage builds, Nginx, Kubernetes) are
  intentionally left out so the configuration stays beginner friendly.
