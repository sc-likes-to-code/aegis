from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from fastapi import HTTPException, status, UploadFile
from app.models.profile import Profile
from app.schemas.profile import ProfileUpdate
from app.services.storage_service import BaseStorage

class ProfileService:
  @staticmethod
  async def get_profile(db: AsyncSession, user_id: str) -> Profile:
    stmt = select(Profile).where(Profile.user_id == user_id)
    result = await db.execute(stmt)
    profile = result.scalars().first()
    if not profile:
      raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Profile not found"
      )
    return profile

  @staticmethod
  async def update_profile(db: AsyncSession, user_id: str, data: ProfileUpdate) -> Profile:
    profile = await ProfileService.get_profile(db, user_id)
    
    update_data = data.model_dump(exclude_unset=True)
    for key, val in update_data.items():
      setattr(profile, key, val)
      
    await db.commit()
    await db.refresh(profile)
    return profile

  @staticmethod
  async def upload_avatar(
    db: AsyncSession,
    user_id: str,
    file: UploadFile,
    storage: BaseStorage
  ) -> Profile:
    profile = await ProfileService.get_profile(db, user_id)
    
    # Save the file
    avatar_url = await storage.save_file(file, "avatars")
    
    # Delete old avatar file if existed
    if profile.avatar_url:
      await storage.delete_file(profile.avatar_url)
      
    profile.avatar_url = avatar_url
    await db.commit()
    await db.refresh(profile)
    return profile
