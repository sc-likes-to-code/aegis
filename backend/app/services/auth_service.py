from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from fastapi import HTTPException, status
from app.models.user import User
from app.models.profile import Profile
from app.models.settings import Settings
from app.schemas.auth import UserRegister, UserLogin, Token, UserSession
from app.core.security import get_password_hash, verify_password, create_access_token, create_refresh_token, decode_token

class AuthService:
  @staticmethod
  async def register_user(db: AsyncSession, data: UserRegister) -> User:
    # 1. Check if user already exists
    stmt = select(User).where(User.email == data.email)
    result = await db.execute(stmt)
    existing_user = result.scalars().first()
    if existing_user:
      raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail="An operator profile with this email address already exists."
      )

    # 2. Map activation token to role categories
    token_role_map = {
      "SYS-2026-F1FA-ADMIN": "Super Admin",
      "SYS-2026-F1FA-SEC": "Security Officer",
      "SYS-2026-F1FA-MED": "Medical Officer",
      "SYS-2026-F1FA-OPS": "Operations Manager",
      "SYS-2026-F1FA-STAD": "Stadium Manager",
    }
    
    assigned_role = token_role_map.get(data.token.upper(), "Guest")

    # 3. Create User record
    new_user = User(
      email=data.email,
      hashed_password=get_password_hash(data.password),
      role=assigned_role,
      is_active=True,
      is_verified=True
    )
    db.add(new_user)
    await db.flush() # Flush to populate new_user.id

    # 4. Initialize Profile
    new_profile = Profile(
      user_id=new_user.id,
      name=data.name,
      language="en",
      timezone="UTC",
      theme="dark"
    )
    db.add(new_profile)

    # 5. Initialize Settings
    new_settings = Settings(
      user_id=new_user.id,
      dark_mode=True,
      theme_color="cyan",
      units="metric",
      keyboard_shortcuts_enabled=True
    )
    db.add(new_settings)

    await db.commit()
    await db.refresh(new_user)
    return new_user

  @staticmethod
  async def login_user(db: AsyncSession, data: UserLogin) -> Token:
    # Fetch User
    stmt = select(User).where(User.email == data.email)
    result = await db.execute(stmt)
    user = result.scalars().first()
    
    if not user or not verify_password(data.password, user.hashed_password):
      raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid credentials. Verify your email and password."
      )
    
    if not user.is_active:
      raise HTTPException(
        status_code=status.HTTP_403_FORBIDDEN,
        detail="This operator account is deactivated."
      )

    # Generate tokens
    access_token = create_access_token(subject=user.id)
    refresh_token = create_refresh_token(subject=user.id)
    
    return Token(
      access_token=access_token,
      refresh_token=refresh_token
    )

  @staticmethod
  async def get_user_session(db: AsyncSession, user_id: str) -> UserSession:
    # Fetch User
    stmt = select(User).where(User.id == user_id)
    result = await db.execute(stmt)
    user = result.scalars().first()
    if not user:
      raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="User not found"
      )

    # Fetch Profile
    stmt_profile = select(Profile).where(Profile.user_id == user_id)
    res_profile = await db.execute(stmt_profile)
    profile = res_profile.scalars().first()

    # Fetch Settings
    stmt_settings = select(Settings).where(Settings.user_id == user_id)
    res_settings = await db.execute(stmt_settings)
    settings = res_settings.scalars().first()

    return UserSession(
      user=user,
      profile=profile,
      settings=settings
    )

  @staticmethod
  async def refresh_access_token(refresh_token: str) -> str:
    payload = decode_token(refresh_token)
    if not payload or payload.get("type") != "refresh":
      raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired refresh token."
      )
    
    user_id = payload.get("sub")
    if not user_id:
      raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid token payload metadata."
      )
      
    return create_access_token(subject=user_id)
