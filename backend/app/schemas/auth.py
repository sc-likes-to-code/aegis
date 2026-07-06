from pydantic import BaseModel, EmailStr
from typing import Optional
from app.schemas.user import UserOut
from app.schemas.profile import ProfileOut
from app.schemas.settings import SettingsOut

class UserRegister(BaseModel):
  name: str
  email: EmailStr
  token: str # FIFA Activation token
  password: str # Required to set password on signup

class UserLogin(BaseModel):
  email: EmailStr
  password: str

class Token(BaseModel):
  access_token: str
  refresh_token: str
  token_type: str = "bearer"

class UserSession(BaseModel):
  user: UserOut
  profile: ProfileOut
  settings: SettingsOut

class TokenRefreshRequest(BaseModel):
  refresh_token: str
