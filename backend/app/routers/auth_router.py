from datetime import datetime, timezone

from bson import ObjectId
from fastapi import APIRouter, HTTPException, status, Depends

from app.auth import (
    hash_password,
    verify_password,
    create_access_token,
    verify_google_token,
    get_current_user,
)
from app.database import get_users_collection
from app.models import (
    UserRegister,
    UserLogin,
    GoogleAuthRequest,
    TokenResponse,
    UserResponse,
)

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


def user_to_response(user: dict) -> UserResponse:
    return UserResponse(
        id=str(user["_id"]),
        email=user["email"],
        name=user["name"],
        created_at=user.get("created_at", datetime.now(timezone.utc)),
        avatar_url=user.get("avatar_url"),
    )


@router.post("/register", response_model=TokenResponse)
async def register(data: UserRegister):
    users = get_users_collection()
    # Check if email exists
    existing = await users.find_one({"email": data.email})
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email đã được sử dụng",
        )

    # Create user
    user_doc = {
        "email": data.email,
        "name": data.name,
        "hashed_password": hash_password(data.password),
        "google_id": None,
        "avatar_url": None,
        "created_at": datetime.now(timezone.utc),
    }
    result = await users.insert_one(user_doc)
    user_doc["_id"] = result.inserted_id

    token = create_access_token(str(result.inserted_id))
    return TokenResponse(
        access_token=token,
        user=user_to_response(user_doc),
    )


@router.post("/login", response_model=TokenResponse)
async def login(data: UserLogin):
    users = get_users_collection()
    user = await users.find_one({"email": data.email})
    if not user or not user.get("hashed_password"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email hoặc mật khẩu không đúng",
        )

    if not verify_password(data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email hoặc mật khẩu không đúng",
        )

    token = create_access_token(str(user["_id"]))
    return TokenResponse(
        access_token=token,
        user=user_to_response(user),
    )


@router.post("/google", response_model=TokenResponse)
async def google_auth(data: GoogleAuthRequest):
    users = get_users_collection()
    # Verify Google token
    google_user = await verify_google_token(data.token)
    if not google_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Google token không hợp lệ",
        )

    # Find or create user
    user = await users.find_one(
        {"$or": [{"google_id": google_user["google_id"]}, {"email": google_user["email"]}]}
    )

    if user:
        # Update google_id if not set
        if not user.get("google_id"):
            await users.update_one(
                {"_id": user["_id"]},
                {"$set": {"google_id": google_user["google_id"], "avatar_url": google_user["avatar_url"]}},
            )
            user["google_id"] = google_user["google_id"]
            user["avatar_url"] = google_user["avatar_url"]
    else:
        # Create new user
        user = {
            "email": google_user["email"],
            "name": google_user["name"],
            "hashed_password": None,
            "google_id": google_user["google_id"],
            "avatar_url": google_user["avatar_url"],
            "created_at": datetime.now(timezone.utc),
        }
        result = await users.insert_one(user)
        user["_id"] = result.inserted_id

    token = create_access_token(str(user["_id"]))
    return TokenResponse(
        access_token=token,
        user=user_to_response(user),
    )


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return user_to_response(current_user)
