# Lumina Dental Care

Full-stack dental clinic website built with **React + Vite + Tailwind CSS** on the frontend and a **zero-dependency Node.js + built-in SQLite (`node:sqlite`)** REST API backend.

> Requires **Node.js 22.13+ / 24+** (uses built-in `node:sqlite`).

## Quick Start

1. Copy `.env.example` to `.env` and set a strong `ADMIN_PASSWORD` (optional for local dev; defaults to `lumina-admin`).
2. Run both the backend (`http://127.0.0.1:5000`) and Vite frontend (`http://localhost:5173`) together:
   ```powershell
   npm run dev:full
   ```
   *(On Windows PowerShell where `npm.ps1` is blocked by execution policy, use `npm.cmd run dev:full`.)*

### Individual Commands
- **Frontend dev server** (proxies `/api` to port `5000`): `npm run dev`
- **Backend API server**: `npm run server` (or `npm run server:dev` with auto-reload)
- **Production build & serve from one server**:
  ```powershell
  npm run build
  npm start
  ```

## Staff Portal (Admin Dashboard)
Open `/admin` (also linked as **Staff Portal** in the footer) to:
- View and filter **Appointments**, **Messages**, and **Newsletter Subscribers**
- Update appointment status (`pending`, `confirmed`, `completed`, `cancelled`)
- Update message status (`new`, `in_progress`, `resolved`)
- Delete records

## API Endpoints

### Public
- `GET /api/health` — Server and SQLite status
- `GET /api/services` — List dental services (`?category=Restorative`)
- `GET /api/team` — List clinic specialists
- `POST /api/appointments` — Create appointment request
- `POST /api/messages` — Submit contact form inquiry
- `POST /api/newsletter` — Subscribe email to newsletter

### Protected (Bearer token from `POST /api/admin/login`)
- `POST /api/admin/login` — `{ "password": "..." }` → returns `{ token, expiresAt }`
- `POST /api/admin/logout` — Revoke current session token
- `GET /api/admin/stats` — Dashboard summary counts
- `GET /api/appointments` / `PATCH /api/appointments/:id` / `DELETE /api/appointments/:id`
- `GET /api/messages` / `PATCH /api/messages/:id` / `DELETE /api/messages/:id`
- `GET /api/newsletter` / `DELETE /api/newsletter/:id`
