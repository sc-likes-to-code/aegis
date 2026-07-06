from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.schemas.auth import UserRegister, UserLogin, Token, UserSession, TokenRefreshRequest
from app.services.auth_service import AuthService
from app.core.dependencies import get_current_active_user
from app.models.user import User

from app.core.logging import auth_logger

router = APIRouter()

@router.post("/register", response_model=UserSession, status_code=status.HTTP_201_CREATED)
async def register(data: UserRegister, db: AsyncSession = Depends(get_db)):
  user = await AuthService.register_user(db, data)
  auth_logger.info(f"Operator registration successful: {data.email} as role {user.role}")
  return await AuthService.get_user_session(db, user.id)

@router.post("/login", response_model=Token)
async def login(data: UserLogin, db: AsyncSession = Depends(get_db)):
  try:
    token = await AuthService.login_user(db, data)
    auth_logger.info(f"Operator login successful: {data.email}")
    return token
  except Exception as e:
    auth_logger.warning(f"Operator login failed: {data.email} - reason: {e}")
    raise

@router.post("/refresh", response_model=Token)
async def refresh(data: TokenRefreshRequest):
  new_access_token = await AuthService.refresh_access_token(data.refresh_token)
  return Token(
    access_token=new_access_token,
    refresh_token=data.refresh_token
  )

@router.get("/me", response_model=UserSession)
async def get_me(
  current_user: User = Depends(get_current_active_user),
  db: AsyncSession = Depends(get_db)
):
  return await AuthService.get_user_session(db, current_user.id)
