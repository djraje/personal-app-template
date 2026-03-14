# Personal App Template

Reusable scaffolding for full-stack apps: React + FastAPI + PostgreSQL + Railway.

## Quick Start

### 1. Clone and rename
```bash
git clone https://github.com/rkaul/personal-app-template.git my-new-app
cd my-new-app
rm -rf .git && git init
```

### 2. Backend setup
```bash
cd backend
cp ../.env.example .env        # edit with your DB credentials
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Database
```bash
# Create your local database
createdb myapp

# After defining models, create a migration:
cd backend
alembic revision -m "initial_schema"
# Edit the generated migration file, then:
alembic upgrade head
```

### 5. Deploy to Railway
```bash
# One-time: link to a Railway project
railway init
# Add a Postgres plugin in Railway dashboard
# Create two services: backend + frontend
# Set env vars on Railway (DATABASE_URL, API_KEY, FRONTEND_URL, VITE_API_URL, VITE_API_KEY)

# Update scripts/deploy.sh with your service IDs, then:
./scripts/deploy.sh all
```

## Structure
```
backend/
  app/
    main.py          # FastAPI app
    config.py        # Settings from env vars
    database.py      # SQLModel engine
    models/          # Your data models
    api/             # Your route handlers
    services/        # Your external API clients
  alembic/           # DB migrations
  Dockerfile

frontend/
  src/
    App.tsx          # Router + shell
    pages/           # Your pages
    components/      # Your components
    services/api.ts  # Axios client
    types/           # TypeScript interfaces
  Dockerfile
  nginx.conf

scripts/
  deploy.sh          # One-command Railway deploy
```

## Tech Stack
- **Backend**: Python, FastAPI, SQLModel, PostgreSQL, Alembic
- **Frontend**: React 18, TypeScript, Vite, React Router, Axios
- **Hosting**: Railway (Docker)
