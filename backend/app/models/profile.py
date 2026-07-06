import uuid
from sqlalchemy import Column, String, DateTime, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.core.database import Base

class Profile(Base):
  __tablename__ = "profiles"

  id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
  user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
  name = Column(String(255), nullable=False)
  avatar_url = Column(String(1024), nullable=True)
  language = Column(String(10), default="en", nullable=False)
  timezone = Column(String(50), default="UTC", nullable=False)
  theme = Column(String(20), default="dark", nullable=False)
  updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

  # Relationships
  user = relationship("User", back_populates="profile")
