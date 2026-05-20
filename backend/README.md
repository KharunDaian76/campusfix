# CampusFix Backend

Simple Node.js + Express API for the CampusFix issue reporting system.

Data is stored in a plain JSON file (`data/issues.json`) so it is easy
to read and modify while learning.

## Folder structure

```
backend/
├── controllers/
│   ├── authController.js
│   └── issueController.js
├── data/
│   └── issues.json
├── routes/
│   ├── authRoutes.js
│   └── issueRoutes.js
├── package.json
└── server.js
```

## Setup

```bash
cd backend
npm install
```

## Run

```bash
npm start
```

The server runs on `http://localhost:5000`.

## API Endpoints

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
