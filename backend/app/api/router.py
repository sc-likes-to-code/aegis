from fastapi import APIRouter
from app.api.v1.health import router as health_router
from app.api.v1.auth import router as auth_router
from app.api.v1.profiles import router as profiles_router
from app.api.v1.settings import router as settings_router
from app.api.v1.notifications import router as notifications_router
from app.api.v1.admin import router as admin_router

api_router = APIRouter()

api_router.include_router(health_router, tags=["Health"])
api_router.include_router(auth_router, prefix="/auth", tags=["Authentication"])
api_router.include_router(profiles_router, tags=["Profile"])
api_router.include_router(settings_router, tags=["Settings"])
api_router.include_router(notifications_router, tags=["Notifications"])
api_router.include_router(admin_router, tags=["Admin"])
