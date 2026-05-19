from motor.motor_asyncio import AsyncIOMotorClient
from app.config import get_settings

# Lazy initialization - connect only when needed
_client: AsyncIOMotorClient | None = None
_db = None


def get_db():
    """Get database instance. Lazy-initializes connection on first call."""
    global _client, _db
    if _client is None:
        settings = get_settings()
        _client = AsyncIOMotorClient(settings.mongodb_url)
        try:
            _db = _client.get_default_database()
        except Exception:
            _db = _client["easye_ai"]
    return _db


# Collection accessors
def get_users_collection():
    return get_db()["users"]


def get_conversations_collection():
    return get_db()["conversations"]


def get_progress_collection():
    return get_db()["progress"]


async def create_indexes():
    """Create database indexes on startup."""
    database = get_db()
    await database["users"].create_index("email", unique=True)
    await database["users"].create_index("google_id", sparse=True)
    await database["conversations"].create_index("user_id")
    await database["progress"].create_index("user_id")
