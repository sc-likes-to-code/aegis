import uuid
from sqlalchemy import Column, String, Boolean, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.core.database import Base

class User(Base):
  __tablename__ = "users"

  id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
  email = Column(String(255), unique=True, index=True, nullable=False)
  hashed_password = Column(String(255), nullable=False)
  role = Column(String(50), default="Guest", nullable=False)
  is_active = Column(Boolean, default=True, nullable=False)
  is_verified = Column(Boolean, default=False, nullable=False)
  created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
  updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)

  # Relationships
  profile = relationship("Profile", back_populates="user", uselist=False, cascade="all, delete-orphan")
  settings = relationship("Settings", back_populates="user", uselist=False, cascade="all, delete-orphan")
  notifications = relationship("Notification", back_populates="user", cascade="all, delete-orphan")
