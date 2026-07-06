from contextlib import asynccontextmanager
import os
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.core.config import settings
from app.core.redis import redis_manager
from app.database.init_db import run_db_migrations, seed_default_superadmin
from app.api.router import api_router

@asynccontextmanager
async def lifespan(app: FastAPI):
  # 1. Run migrations synchronously (safely boots db tables first)
  run_db_migrations()
  
  # 2. Seed Super Admin account
  await seed_default_superadmin()
  
  # 3. Connect Redis manager
  redis_manager.connect()
  print("AEGIS_STARTUP: Connected to Redis server.")
  
  yield
  
  # 4. Clean up connection pool on shutdown
  await redis_manager.disconnect()
  print("AEGIS_SHUTDOWN: Disconnected from Redis server.")

app = FastAPI(
  title="AEGIS Command API",
  description="Autonomous Event Governance & Intelligence System Core API Operations",
  version="1.0.0",
  lifespan=lifespan
)

# CORS Configuration
# Adjust origins in production
app.add_middleware(
  CORSMiddleware,
  allow_origins=["*"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)

# Mount local file uploads statically
# Creates the uploads dir if it was not created yet
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Consolidated Routing
app.include_router(api_router, prefix="/api/v1")

# Global Exception Handlers for Enterprise Standards
@app.exception_handler(StarletteHTTPException)
async def http_exception_handler(request: Request, exc: StarletteHTTPException):
  return JSONResponse(
    status_code=exc.status_code,
    content={
      "status": "error",
      "code": exc.status_code,
      "detail": exc.detail
    }
  )

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
  errors = []
  for err in exc.errors():
    errors.append({
      "field": " -> ".join(map(str, err.get("loc", []))),
      "message": err.get("msg", "Validation error"),
      "type": err.get("type", "value_error")
    })
  
  return JSONResponse(
    status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
    content={
      "status": "error",
      "code": 422,
      "detail": "Input validation constraints breached.",
      "errors": errors
    }
  )

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
  # In production, log traceback details to monitoring services
  print(f"AEGIS_INTERNAL_ERROR: {exc}")
  return JSONResponse(
    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
    content={
      "status": "error",
      "code": 500,
      "detail": "Internal server transaction error occurred. Recalibrate core."
    }
  )
