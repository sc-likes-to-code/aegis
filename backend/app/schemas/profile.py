from pydantic import BaseModel
from typing import Optional

class ProfileBase(BaseModel):
  name: str
  avatar_url: Optional[str] = None
  language: str = "en"
  timezone: str = "UTC"
  theme: str = "dark"

class ProfileUpdate(BaseModel):
  name: Optional[str] = None
  avatar_url: Optional[str] = None
  language: Optional[str] = None
  timezone: Optional[str] = None
  theme: Optional[str] = None

class ProfileOut(ProfileBase):
  id: str
  user_id: str

  class Config:
    from_attributes = True
