from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from fastapi import HTTPException, status
from app.models.settings import Settings
from app.schemas.settings import SettingsUpdate

class SettingsService:
  @staticmethod
  async def get_settings(db: AsyncSession, user_id: str) -> Settings:
    stmt = select(Settings).where(Settings.user_id == user_id)
    result = await db.execute(stmt)
    settings = result.scalars().first()
    if not settings:
      raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Settings not found"
      )
    return settings

  @staticmethod
  async def update_settings(db: AsyncSession, user_id: str, data: SettingsUpdate) -> Settings:
    settings = await SettingsService.get_settings(db, user_id)
    
    update_data = data.model_dump(exclude_unset=True)
    for key, val in update_data.items():
      setattr(settings, key, val)
      
    await db.commit()
    await db.refresh(settings)
    return settings
