from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import get_current_active_user
from app.schemas.notification import NotificationOut
from app.services.notification_service import NotificationService
from app.models.user import User
from typing import List

router = APIRouter()

@router.get("/notifications", response_model=List[NotificationOut])
async def get_my_notifications(
  current_user: User = Depends(get_current_active_user),
  db: AsyncSession = Depends(get_db)
):
  return await NotificationService.get_user_notifications(db, current_user.id)

@router.post("/notifications/{id}/read", response_model=NotificationOut)
async def mark_notification_read(
  id: str,
  current_user: User = Depends(get_current_active_user),
  db: AsyncSession = Depends(get_db)
):
  return await NotificationService.mark_as_read(db, current_user.id, id)

@router.post("/notifications/read-all", response_model=List[NotificationOut])
async def mark_all_notifications_read(
  current_user: User = Depends(get_current_active_user),
  db: AsyncSession = Depends(get_db)
):
  return await NotificationService.mark_all_as_read(db, current_user.id)
