from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import get_current_active_user
from app.schemas.settings import SettingsOut, SettingsUpdate
from app.services.settings_service import SettingsService
from app.models.user import User

router = APIRouter()

@router.get("/settings", response_model=SettingsOut)
async def get_my_settings(
  current_user: User = Depends(get_current_active_user),
  db: AsyncSession = Depends(get_db)
):
  return await SettingsService.get_settings(db, current_user.id)

@router.put("/settings", response_model=SettingsOut)
async def update_my_settings(
  data: SettingsUpdate,
  current_user: User = Depends(get_current_active_user),
  db: AsyncSession = Depends(get_db)
):
  return await SettingsService.update_settings(db, current_user.id, data)
