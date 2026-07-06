from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.core.database import get_db
from app.core.security import decode_token
from app.models.user import User
from typing import List

# Standard OAuth2 Scheme pointing to login endpoint
oauth2_scheme = OAuth2PasswordBearer(
  tokenUrl="/api/v1/auth/login",
  auto_error=False # Let custom exceptions handle failures cleanly
)

async def get_current_user(
  db: AsyncSession = Depends(get_db),
  token: str = Depends(oauth2_scheme)
) -> User:
  credentials_exception = HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail="Session expired or invalid token. Re-authenticate.",
    headers={"WWW-Authenticate": "Bearer"},
  )
  
  if not token:
    raise credentials_exception

  payload = decode_token(token)
  if not payload or payload.get("type") != "access":
    raise credentials_exception
    
  user_id: str = payload.get("sub")
  if user_id is None:
    raise credentials_exception
    
  stmt = select(User).where(User.id == user_id)
  result = await db.execute(stmt)
  user = result.scalars().first()
  
  if user is None:
    raise credentials_exception
    
  return user

def get_current_active_user(current_user: User = Depends(get_current_user)) -> User:
  if not current_user.is_active:
    raise HTTPException(
      status_code=status.HTTP_403_FORBIDDEN,
      detail="This operator account is deactivated."
    )
  return current_user

class RoleChecker:
  def __init__(self, allowed_roles: List[str]):
    self.allowed_roles = allowed_roles

  def __call__(self, current_user: User = Depends(get_current_active_user)) -> User:
    if current_user.role not in self.allowed_roles:
      raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail="Privilege mismatch. You do not have permissions to access this route."
      )
    return current_user
