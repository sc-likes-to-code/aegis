import uuid
from sqlalchemy import Column, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Settings(Base):
  __tablename__ = "settings"

  id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
  user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
  dark_mode = Column(Boolean, default=True, nullable=False)
  theme_color = Column(String(50), default="cyan", nullable=False)
  units = Column(String(20), default="metric", nullable=False)
  keyboard_shortcuts_enabled = Column(Boolean, default=True, nullable=False)

  # Relationships
  user = relationship("User", back_populates="settings")
