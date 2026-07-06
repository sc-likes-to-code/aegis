import os
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from alembic.config import Config
from alembic import command

from app.core.config import settings
from app.core.database import AsyncSessionLocal
from app.models.user import User
from app.models.profile import Profile
from app.models.settings import Settings
from app.models.notification import Notification
from app.core.security import get_password_hash

def run_db_migrations():
  """Triggers Alembic migrations programmatically to sync the database."""
  print("AEGIS_STARTUP: Initializing database migration sequence...")
  # Resolve path to alembic.ini relative to this file
  base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
  alembic_ini_path = os.path.join(base_dir, "alembic.ini")
  
  alembic_cfg = Config(alembic_ini_path)
  alembic_cfg.set_main_option("sqlalchemy.url", settings.database_url_sync)
  
  try:
    command.upgrade(alembic_cfg, "head")
    print("AEGIS_STARTUP: Database migrations applied successfully.")
  except Exception as e:
    print(f"AEGIS_STARTUP_ERROR: Failed to run database migrations: {e}")
    # Continue startup: in some containers the database might already be synced

async def seed_default_superadmin():
  """Seeds the default Super Admin account if it does not already exist."""
  async with AsyncSessionLocal() as db:
    try:
      # Check if super admin email exists
      stmt = select(User).where(User.email == settings.DEFAULT_SUPERADMIN_EMAIL)
      result = await db.execute(stmt)
      admin = result.scalars().first()
      
      if not admin:
        print(f"AEGIS_SEED: Default Super Admin '{settings.DEFAULT_SUPERADMIN_EMAIL}' not found. Seeding new credentials...")
        
        # 1. User
        new_admin = User(
          email=settings.DEFAULT_SUPERADMIN_EMAIL,
          hashed_password=get_password_hash(settings.DEFAULT_SUPERADMIN_PASSWORD),
          role="Super Admin",
          is_active=True,
          is_verified=True
        )
        db.add(new_admin)
        await db.flush() # Populate ID

        # 2. Profile
        admin_profile = Profile(
          user_id=new_admin.id,
          name="System Administrator",
          language="en",
          timezone="UTC",
          theme="dark"
        )
        db.add(admin_profile)

        # 3. Settings
        admin_settings = Settings(
          user_id=new_admin.id,
          dark_mode=True,
          theme_color="cyan",
          units="metric",
          keyboard_shortcuts_enabled=True
        )
        db.add(admin_settings)

        # 4. Initial System Notification
        system_notification = Notification(
          user_id=new_admin.id,
          title="System Core Online",
          message="AEGIS Autonomous Operating System successfully boot sequenced. All channels secure.",
          severity="success",
          is_read=False
        )
        db.add(system_notification)

        await db.commit()
        print("AEGIS_SEED: Seeding operations completed successfully.")
      else:
        print(f"AEGIS_SEED: Super Admin '{settings.DEFAULT_SUPERADMIN_EMAIL}' already registered. Skipping.")
    except Exception as e:
      print(f"AEGIS_SEED_ERROR: Seeding sequence interrupted: {e}")
