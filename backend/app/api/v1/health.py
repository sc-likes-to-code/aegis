from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.sql import text
from app.core.database import get_db
from app.core.redis import get_redis
import redis.asyncio as aioredis

router = APIRouter()

@router.get("/health", status_code=200)
async def health_check(
  db: AsyncSession = Depends(get_db),
  redis_client: aioredis.Redis = Depends(get_redis)
):
  db_ok = False
  redis_ok = False

  # Test PostgreSQL Connection
  try:
    await db.execute(text("SELECT 1"))
    db_ok = True
  except Exception as e:
    # In production, log error details
    pass

  # Test Redis Connection
  try:
    await redis_client.ping()
    redis_ok = True
  except Exception as e:
    pass

  if not db_ok or not redis_ok:
    raise HTTPException(
      status_code=503,
      detail={
        "status": "degraded",
        "postgres_connected": db_ok,
        "redis_connected": redis_ok
      }
    )

  return {
    "status": "nominal",
    "postgres_connected": True,
    "redis_connected": True,
    "version": "1.0.0"
  }
