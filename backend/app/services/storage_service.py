import os
import shutil
import uuid
from abc import ABC, abstractmethod
from fastapi import UploadFile
from app.core.config import settings

class BaseStorage(ABC):
  @abstractmethod
  async def save_file(self, file: UploadFile, folder: str) -> str:
    """Saves a file and returns its public URL/path."""
    pass

  @abstractmethod
  async def delete_file(self, file_path: str) -> bool:
    """Deletes a file from storage."""
    pass

class LocalStorage(BaseStorage):
  def __init__(self, upload_dir: str = settings.UPLOAD_DIR):
    self.upload_dir = upload_dir
    os.makedirs(self.upload_dir, exist_ok=True)

  async def save_file(self, file: UploadFile, folder: str) -> str:
    # Ensure clean directory names
    target_dir = os.path.join(self.upload_dir, folder)
    os.makedirs(target_dir, exist_ok=True)

    original_filename = file.filename or "file"
    file_ext = os.path.splitext(original_filename)[1]
    
    # Generate unique filename to avoid collision
    unique_filename = f"{uuid.uuid4()}{file_ext}"
    file_path = os.path.join(target_dir, unique_filename)
    
    # Copy file stream
    with open(file_path, "wb") as buffer:
      shutil.copyfileobj(file.file, buffer)
    
    # Return virtual path format
    return f"/uploads/{folder}/{unique_filename}"

  async def delete_file(self, file_path: str) -> bool:
    if file_path.startswith("/uploads/"):
      relative_path = file_path.replace("/uploads/", "")
      real_path = os.path.join(self.upload_dir, relative_path)
      if os.path.exists(real_path):
        os.remove(real_path)
        return True
    return False

def get_storage() -> BaseStorage:
  return LocalStorage()
