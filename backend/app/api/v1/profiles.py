from fastapi import APIRouter, Depends, UploadFile, File, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.core.dependencies import get_current_active_user
from app.schemas.profile import ProfileOut, ProfileUpdate
from app.services.profile_service import ProfileService
from app.services.storage_service import get_storage, BaseStorage
from app.models.user import User

router = APIRouter()

@router.get("/profile", response_model=ProfileOut)
async def get_my_profile(
  current_user: User = Depends(get_current_active_user),
  db: AsyncSession = Depends(get_db)
):
  return await ProfileService.get_profile(db, current_user.id)

@router.put("/profile", response_model=ProfileOut)
async def update_my_profile(
  data: ProfileUpdate,
  current_user: User = Depends(get_current_active_user),
  db: AsyncSession = Depends(get_db)
):
  return await ProfileService.update_profile(db, current_user.id, data)

@router.post("/profile/avatar", response_model=ProfileOut)
async def upload_my_avatar(
  file: UploadFile = File(...),
  current_user: User = Depends(get_current_active_user),
  db: AsyncSession = Depends(get_db),
  storage: BaseStorage = Depends(get_storage)
):
  return await ProfileService.upload_avatar(db, current_user.id, file, storage)
