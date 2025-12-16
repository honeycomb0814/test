Clinic Appointment Web Project
====================================

A small Laravel API (PostgreSQL) with a minimal React client to prove the booking concurrency rules.

Structure
- Backend under `backend/`
- Frontend under `frontend/`

Quick starts
------------------------------
Prerequisites: PHP 8.1+, Composer, Node 18+, PostgreSQL.

Backend
1) `cd backend`
2) Install Laravel into this folder (keeps the provided app code):
   ```
   composer create-project laravel/laravel .
   ```
3) Copy `.env.example` to `.env`, set your Postgres connection.
4) Generate app key: `php artisan key:generate`
5) Migrate & seed: `php artisan migrate --seed`
6) Serve: `php artisan serve` (http://127.0.0.1:8000)
   - API base: http://localhost:8000/api
   - Endpoints: `/doctors`, `/doctors/{id}/availability?date=YYYY-MM-DD`, `/appointments`
7) Concurrency sanity check: run two POSTs for the same slot at once; one returns 201, the other 409 (“Slot was just booked...”):
   ```
   curl -X POST http://127.0.0.1:8000/api/appointments \
     -H "Content-Type: application/json" \
     -d '{"doctor_id":1,"patient_name":"Test","start_time":"2025-01-10T09:00:00+00:00"}'
   ```

Frontend
1) `cd frontend`
2) `npm install`
3) Set API base if needed: create `.env` with `VITE_API_URL=http://localhost:8000/api`
4) Run: `npm run dev` (Vite on http://localhost:3000)

Notes
- More backend detail: `backend/README.md`
- Business rules: 30-minute slots, 09:00–17:00, Mon–Fri; unique `(doctor_id, start_time)` plus pessimistic lock to prevent double-booking.