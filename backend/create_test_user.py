"""
Script to create a test user for development.
Run: python create_test_user.py
"""
import asyncio
from datetime import datetime, timezone
from motor.motor_asyncio import AsyncIOMotorClient
import bcrypt
from dotenv import load_dotenv
import os

load_dotenv()


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


async def create_test_user():
    mongodb_url = os.getenv("MONGODB_URL", "mongodb://localhost:27017/easye_ai")
    client = AsyncIOMotorClient(mongodb_url)

    try:
        db = client.get_default_database()
    except Exception:
        db = client["easye_ai"]

    users = db["users"]

    # Test account credentials
    test_email = "test@easye.ai"
    test_password = "test123456"
    test_name = "Test User"

    # Check if already exists
    existing = await users.find_one({"email": test_email})
    if existing:
        print(f"Test user already exists!")
        print(f"  Email: {test_email}")
        print(f"  Password: {test_password}")
        client.close()
        return

    # Create user
    user_doc = {
        "email": test_email,
        "name": test_name,
        "hashed_password": hash_password(test_password),
        "google_id": None,
        "avatar_url": None,
        "created_at": datetime.now(timezone.utc),
    }

    result = await users.insert_one(user_doc)
    print(f"Test user created successfully!")
    print(f"  ID: {result.inserted_id}")
    print(f"  Email: {test_email}")
    print(f"  Password: {test_password}")
    print(f"\nUse these credentials to login at http://localhost:3000/login")

    client.close()


if __name__ == "__main__":
    asyncio.run(create_test_user())
