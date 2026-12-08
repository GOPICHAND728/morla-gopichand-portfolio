# Morla Gopichand — Developer Portfolio (React.js + Django)

Full-stack developer portfolio built with **React.js + JavaScript (Vite)** in `frontend/` and **Django** in `backend/`, following the RPGL Portfolio Checklist.

## Project Structure

```text
morla-gopichand-portfolio/
├── frontend/          # React.js (JavaScript JSX) + Vite
│   ├── public/assets/ # Profile photo, project screenshots & demo videos
│   └── src/
│       ├── components/
│       └── data/portfolioData.js
└── backend/           # Django REST API & SQLite storage
    ├── api/
    └── portfolio_backend/
```

## Running Locally

### 1. Build or Run React.js Frontend (`frontend/`)
```bat
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173` and proxies `/api/*` requests to Django.

To build static production files into `frontend/dist/`:
```bat
cd frontend
npm run build
```

### 2. Run Django Backend (`backend/`)
```bat
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Backend runs at `http://127.0.0.1:8000`:
- `GET /api/health/` — Health check
- `GET /api/portfolio/` — Portfolio summary JSON
- `POST /api/contact/` — Saves validated contact form messages into SQLite (`/admin/`)
- Once `frontend/dist/` is built, Django also serves the complete React app directly at `http://127.0.0.1:8000/`.
