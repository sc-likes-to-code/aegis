from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from fastapi import HTTPException, status
from app.models.notification import Notification
from app.schemas.notification import NotificationCreate, NotificationUpdate
from typing import List

class NotificationService:
  @staticmethod
  async def get_user_notifications(db: AsyncSession, user_id: str) -> List[Notification]:
    # Fetch all notifications for user, ordered by date
    stmt = select(Notification).where(Notification.user_id == user_id).order_by(Notification.created_at.desc())
    result = await db.execute(stmt)
    return list(result.scalars().all())

  @staticmethod
  async def create_notification(db: AsyncSession, data: NotificationCreate) -> Notification:
    new_notif = Notification(
      user_id=data.user_id,
      title=data.title,
      message=data.message,
      severity=data.severity,
      is_read=data.is_read
    )
    db.add(new_notif)
    await db.commit()
    await db.refresh(new_notif)
    return new_notif

  @staticmethod
  async def mark_as_read(db: AsyncSession, user_id: str, notif_id: str) -> Notification:
    stmt = select(Notification).where(Notification.id == notif_id, Notification.user_id == user_id)
    result = await db.execute(stmt)
    notif = result.scalars().first()
    if not notif:
      raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Notification not found"
      )
    notif.is_read = True
    await db.commit()
    await db.refresh(notif)
    return notif

  @staticmethod
  async def mark_all_as_read(db: AsyncSession, user_id: str) -> List[Notification]:
    stmt = select(Notification).where(Notification.user_id == user_id, Notification.is_read == False)
    result = await db.execute(stmt)
    unread_notifs = result.scalars().all()
    for notif in unread_notifs:
      notif.is_read = True
    await db.commit()
    return await NotificationService.get_user_notifications(db, user_id)
