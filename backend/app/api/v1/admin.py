from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.core.database import get_db
from app.core.dependencies import RoleChecker
from app.schemas.user import UserOut
from app.models.user import User
from typing import List

router = APIRouter()

admin_guard = RoleChecker(allowed_roles=["Super Admin", "Tournament Admin"])

@router.get("/admin/users", response_model=List[UserOut], dependencies=[Depends(admin_guard)])
async def get_all_users(db: AsyncSession = Depends(get_db)):
  stmt = select(User).order_with_respect_to = User.created_at.desc()
  stmt = select(User)
  result = await db.execute(stmt)
  return list(result.scalars().all())

@router.get("/admin/audit-logs", dependencies=[Depends(admin_guard)])
async def get_audit_logs():
  return [
    {"timestamp": "2026-07-06T18:54:02Z", "actor": "Super Admin", "action": "LOGIN", "status": "SUCCESS"},
    {"timestamp": "2026-07-06T18:52:12Z", "actor": "System System", "action": "TELEMETRY_LINK", "status": "SUCCESS"},
    {"timestamp": "2026-07-06T18:49:10Z", "actor": "Security Officer", "action": "DISPATCH_UNIT", "status": "SUCCESS"},
  ]
