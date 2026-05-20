# CampusFix Frontend

React + Vite app for the CampusFix issue reporting system.

## Folder structure

```
frontend/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── components/
    │   ├── Footer.jsx
    │   ├── IssueCard.jsx
    │   ├── IssueForm.jsx
    │   ├── Navbar.jsx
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

## Setup

```bash
cd frontend
npm install
```

## Run (development)

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

> Make sure the backend is running on `http://localhost:5000` first,
> otherwise API calls will fail.

## Run with Docker

From the **project root** (one folder up):

```bash
docker compose up --build
```

The frontend will be available at the same URL: `http://localhost:5173`.

## Build (production)

```bash
npm run build
npm run preview
```
