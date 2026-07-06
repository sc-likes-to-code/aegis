import uuid
from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.core.database import Base

class Notification(Base):
  __tablename__ = "notifications"

  id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
  user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
  title = Column(String(255), nullable=False)
  message = Column(String(1024), nullable=False)
  severity = Column(String(50), default="info", nullable=False) # info, warning, critical, success
  is_read = Column(Boolean, default=False, nullable=False)
  created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

  # Relationships
  user = relationship("User", back_populates="notifications")
