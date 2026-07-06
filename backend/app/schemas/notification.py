from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class NotificationBase(BaseModel):
  title: str
  message: str
  severity: str = "info" # info, warning, critical, success
  is_read: bool = False

class NotificationCreate(NotificationBase):
  user_id: str

class NotificationUpdate(BaseModel):
  is_read: Optional[bool] = None

class NotificationOut(NotificationBase):
  id: str
  user_id: str
  created_at: datetime

  class Config:
    from_attributes = True
