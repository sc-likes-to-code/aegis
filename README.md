# AEGIS: Autonomous Event Governance & Intelligence System

"One Intelligence. Every Stadium. Every Second."

AEGIS is an enterprise-scale AI operating system managing tournament operations, spectator flows, transit matrices, and medical dispatches for the FIFA World Cup 2026.

---

## 🛠️ Technology Stack
*   **Frontend**: Next.js 16 (App Router), TypeScript, TailwindCSS, Zustand (State Stores), TanStack Query (Query Caches), Framer Motion.
*   **Backend**: Python FastAPI, SQLAlchemy (Core Async Pools), Alembic (Dynamic Database Migrations), Redis (Cache Client), Pydantic Settings.
*   **Orchestration**: Docker Compose, PostgreSQL 15, Redis 7.

---

## 📁 Repository Layout
```yaml
aegis/
  ├── .github/workflows/   # CI/CD Workflow pipelines (flake8, npm run build)
  ├── backend/             # Python FastAPI Core API Service
  │   ├── app/             # Application source (core, db, models, api routers)
  │   ├── uploads/         # Local file uploads directory (avatars)
  │   ├── logs/            # Rotating system log output files
  │   └── Dockerfile       # Container builds manifest
  ├── docs/                # Comprehensive setup guides
  ├── frontend/            # Next.js 16 Operations Interface
  │   ├── src/             # Pages, layouts, state stores, components
  │   └── Dockerfile       # Multi-stage production container manifest
  ├── shared/              # Cross-module types and roles constants
  └── docker-compose.yml   # Multi-service stack orchestrator
```

---

## 🚀 Running the Stack

To build and run all services in one step (PostgreSQL, Redis, API, Client):
```bash
docker-compose up --build
```
For manual, local instructions on running individual microservices, refer to the [Setup Guide](file:///e:/PromptWars_Virtual/AEGIS/docs/setup_guide.md).
