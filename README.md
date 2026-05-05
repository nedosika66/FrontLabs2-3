# Music project (Django + React SPA)

This repository contains a Django REST backend with a Vite-based React single-page application for **Lab 3 — basic SPA with user management**.

## Prerequisites

- Python 3.11+ recommended
- Node.js 20+ and npm
- MySQL server reachable from your machine (database settings live in `music_project/settings.py`)

## 1. Clone and enter the project

```bash
git clone <your-repository-url>
cd music_project
```

## 2. Python environment

Create and activate a virtual environment (examples):

```bash
python -m venv .venv
.venv\Scripts\activate
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Update `music_project/settings.py` so `DATABASES['default']` points at your MySQL instance (name, user, password, host, port).

Apply migrations and create an admin user if you do not have one yet:

```bash
python manage.py migrate
python manage.py createsuperuser
```

The SPA user-management APIs require **staff** (`is_staff`) users (or superusers). Grant staff on your account via Django admin (`/admin/`) or when creating the user.

## 3. Frontend dependencies and production build

Install JavaScript dependencies:

```bash
cd frontend
npm install
npm run build
cd ..
```

This writes static assets to `frontend/dist/`, which Django serves together with `index.html`.

Optional quality check:

```bash
cd frontend
npm run lint
```

## 4. Run the stack on port 8000

From the **repository root** (with the virtual environment active):

```bash
python manage.py runserver 8000
```

Open `http://127.0.0.1:8000/` for the React SPA. REST endpoints are under `http://127.0.0.1:8000/api/`.

### Deep links and refresh

Client routes such as `/users` are handled by React Router. Django serves `frontend/dist/index.html` for non-API paths so **refresh (F5)** keeps you on the same SPA route.

Legacy HTML views remain available under `http://127.0.0.1:8000/web/`.

## 5. Optional: Vite dev server with API proxy

For faster frontend iteration, run Django on port 8000 and Vite on port 5173:

```bash
cd frontend
npm run dev
```

`vite.config.js` proxies `/api` to `http://127.0.0.1:8000`. Use `http://127.0.0.1:5173/` in the browser for hot reload; use port **8000** when verifying the lab requirement that the SPA is hosted entirely by Django.

## API overview (JSON)

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/auth/csrf/` | Prepares CSRF cookie for unsafe requests |
| POST | `/api/auth/login/` | Body: `{"username","password"}` — establishes session |
| POST | `/api/auth/logout/` | Ends session (authenticated) |
| GET | `/api/auth/me/` | Current user JSON |
| CRUD | `/api/users/` | Staff-only user management |

All SPA calls use `axios` with `withCredentials: true`, JSON bodies, and `X-CSRFToken` on mutating requests.
