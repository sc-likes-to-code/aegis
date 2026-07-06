import redis.asyncio as aioredis
from app.core.config import settings

class RedisManager:
    def __init__(self):
        self.redis_client = None

    def connect(self):
        self.redis_client = aioredis.Redis(
            host=settings.REDIS_HOST,
            port=settings.REDIS_PORT,
            decode_responses=True
        )

    async def disconnect(self):
        if self.redis_client:
            await self.redis_client.close()

redis_manager = RedisManager()

async def get_redis() -> aioredis.Redis:
    if not redis_manager.redis_client:
        redis_manager.connect()
    return redis_manager.redis_client
