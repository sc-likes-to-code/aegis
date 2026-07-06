# AEGIS Phase 2 setup & Deployment Guide

Welcome to Phase 2 of the **Autonomous Event Governance & Intelligence System (AEGIS)**. This document outlines the architecture, setup requirements, and running commands for the newly decoupled Monorepo stack.

---

## 1. Monorepo Architecture Overview

The system is split into three main modules:
*   **`/shared`**: Centralizes role enums (`UserRole`) and contract structures (`UserSessionDTO`) sharing code declarations across future integrations.
*   **`/backend`**: Python FastAPI app managing database pools (PostgreSQL), memory stores (Redis), upload streams, and JWT authentication guards.
*   **`/frontend`**: Next.js App Router workspace connected to API routes via custom Zustand stores (`useAuthStore`, `useNotificationStore`).

---

## 2. Docker Orchestration (Recommended Startup)

To run the complete ecosystem (database, caching engine, API services, client panels) automatically:

```bash
# Build containers and boot in active terminal
docker-compose up --build

# Run in background (Daemon mode)
docker-compose up -d --build
```

### Automatic Startup Lifecycle Hooks
When `docker-compose` boots the `backend` container:
1.  **Wait-For-Dependencies**: PostgreSQL database and Redis server health checks are validated first.
2.  **Database Migration**: Alembic programmatically runs upgrades (`head` revision) syncing the tables structure.
3.  **Super Admin Seed**: The initializer checks for the existence of `DEFAULT_SUPERADMIN_EMAIL` and seeds credentials automatically.
4.  **Uvicorn Boot**: Serves requests on `http://localhost:8000`.

---

## 3. Local Development Manual Setup

If you prefer to run services individually without Docker:

### A. Prerequisite Services
Ensure you have active instances of:
*   **PostgreSQL** (running on port `5432` with a database named `aegis`)
*   **Redis** (running on port `6379`)

### B. Backend API Server Setup
1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Initialize a Python virtual environment:
    ```bash
    python -m venv venv
    # On Windows:
    .\venv\Scripts\activate
    # On macOS/Linux:
    source venv/bin/activate
    ```
3.  Install dependency modules:
    ```bash
    pip install -r requirements.txt
    ```
4.  Verify `.env` configuration (see `/backend/.env` or `.env.example`).
5.  Launch development server:
    ```bash
    python main.py
    ```
    *   API Documentation (Swagger): `http://localhost:8000/docs`
    *   API Redoc: `http://localhost:8000/redoc`

### C. Frontend Client Setup
1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install packages:
    ```bash
    npm install
    ```
3.  Build and run Next.js server:
    ```bash
    # Run dev server
    npm run dev
    # Build & serve production package
    npm run build
    npm run start
    ```
    *   Client URL: `http://localhost:3000`

---

## 4. Environment Parameters Reference

### Backend (`/backend/.env`)
| Key | Default | Description |
| :--- | :--- | :--- |
| `POSTGRES_HOST` | `localhost` | Database hostname |
| `POSTGRES_PORT` | `5432` | Database port number |
| `POSTGRES_USER` | `postgres` | DB superuser name |
| `POSTGRES_PASSWORD` | `postgres` | DB superuser secret |
| `POSTGRES_DB` | `aegis` | Target database catalog |
| `REDIS_HOST` | `localhost` | Redis caching hostname |
| `REDIS_PORT` | `6379` | Redis server port number |
| `JWT_SECRET` | `aegis_super_secret...` | HMAC-SHA256 signing secret |
| `DEFAULT_SUPERADMIN_EMAIL` | `admin@aegis.fifa.com` | Seeder account login |
| `DEFAULT_SUPERADMIN_PASSWORD` | `AdminPassword2026!` | Seeder account credentials |
| `UPLOAD_DIR` | `./uploads` | Destination for avatar streams |

### Frontend (`/frontend/.env.local`)
*   `NEXT_PUBLIC_API_URL`: Points to backend gateway (e.g. `http://localhost:8000/api/v1`).
