# Sankalan Digital

This project has two separate folders:

- `backend/` for Express + MongoDB API
- `frontend/` for React + Tailwind mobile-first app

## Backend setup

```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

## Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Local URLs

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

## Default OTP setup

Worker OTP uses a default env value, not any external OTP provider.

Set it in `backend/.env`:

```env
DEFAULT_WORKER_OTP=123456
```

The worker request OTP API returns this value so you can show and test it directly in local development.

## Main backend routes

- `POST /api/auth/worker/request-otp`
- `POST /api/auth/worker/verify-otp`
- `POST /api/auth/admin/login`
- `GET /api/auth/me`
- `GET/POST/PUT/DELETE /api/centers`
- `GET/POST/PUT/DELETE /api/groups`
- `GET /api/users`
- `POST /api/users/workers`
- `PUT /api/users/workers/:id`
- `POST /api/users/admins`
- `DELETE /api/users/:id`
- `POST /api/reports`
- `GET /api/reports`
- `GET /api/reports/dashboard-summary`
- `GET /api/reports/export/pdf`
- `GET /api/reports/export/excel`
