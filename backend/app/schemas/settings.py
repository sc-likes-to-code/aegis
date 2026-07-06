from pydantic import BaseModel
from typing import Optional

class SettingsBase(BaseModel):
  dark_mode: bool = True
  theme_color: str = "cyan"
  units: str = "metric"
  keyboard_shortcuts_enabled: bool = True

class SettingsUpdate(BaseModel):
  dark_mode: Optional[bool] = None
  theme_color: Optional[str] = None
  units: Optional[str] = None
  keyboard_shortcuts_enabled: Optional[bool] = None

class SettingsOut(SettingsBase):
  id: str
  user_id: str

  class Config:
    from_attributes = True
