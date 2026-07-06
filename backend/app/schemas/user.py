from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class UserBase(BaseModel):
  email: EmailStr

class UserCreate(UserBase):
  password: str

class UserUpdate(BaseModel):
  email: Optional[EmailStr] = None
  password: Optional[str] = None
  role: Optional[str] = None
  is_active: Optional[bool] = None
  is_verified: Optional[bool] = None

class UserOut(UserBase):
  id: str
  role: str
  is_active: bool
  is_verified: bool
  created_at: datetime

  class Config:
    from_attributes = True
