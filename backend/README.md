Backend (Laravel) Setup
=======================

This folder contains only the Laravel app code (controllers, services, models, routes, migration, seeders). Install Laravel with Composer first, then keep these files in place.

Prerequisites
-------------
- PHP 8.1+
- Composer
- PostgreSQL

Installation
------------
1) From this `backend` directory, install Laravel into the existing folder (keep current files):
   - `composer create-project laravel/laravel .`
2) Copy `.env.example` to `.env` and set Postgres connection (`DB_CONNECTION=pgsql`, host, port, database, user, password). Set `APP_KEY` by running:
   - `php artisan key:generate`
3) Run migrations and seeders:
   - `php artisan migrate --seed`
4) Serve the API:
   - `php artisan serve` (defaults to http://127.0.0.1:8000)

Key endpoints
-------------
- `GET /api/doctors` — list doctors.
- `GET /api/doctors/{doctor}/availability?date=YYYY-MM-DD` — 30-min slots (09:00–17:00, Mon–Fri).
- `POST /api/appointments` — book a slot with concurrency controls.

Concurrency & integrity
-----------------------
- Booking uses DB transaction + `lockForUpdate` + unique index `(doctor_id, start_time)`.
- Duplicate-key (SQLSTATE 23505) is caught and returned as 409 with `"Slot was just booked..."`.
- Slot validation enforces Mon–Fri, 30-min alignment, 09:00–17:00.

Quick concurrency repro (manual)
--------------------------------
In one shell (adjust doctor_id/start_time):
```
curl -X POST http://127.0.0.1:8000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{"doctor_id":1,"patient_name":"A","start_time":"2025-01-10T09:00:00+00:00"}'
```
Run the same command simultaneously in another shell; one returns 201, the other 409 with the slot message.
