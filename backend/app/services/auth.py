from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from fastapi import HTTPException, status
from app.models.user import User
from app.schemas.user import LoginRequest
from app.schemas.token import Token
from app.core.config import settings
from app.core.security import hash_password, verify_password, create_access_token


async def login_user(data: LoginRequest, db: AsyncSession) -> Token:
    # Emails are stored lower-cased; sign-in shouldn't care how it was typed.
    email = settings.FIRST_ADMIN_EMAIL if data.email == "admin" else data.email
    result = await db.execute(select(User).where(func.lower(User.email) == email.lower()).with_for_update())
    user = result.scalar_one_or_none()

    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is disabled",
        )

    if user.must_change:
        if not data.new_password:
            raise HTTPException(409, "change_password")
        if data.password == data.new_password or len(data.new_password.strip()) < 12:
            raise HTTPException(422, "Choose a different password of at least 12 characters")
        user.hashed_password = hash_password(data.new_password)
        user.must_change = False
        user.session_version += 1
        await db.flush()
    access_token = create_access_token(subject=user.id, role=user.role.value, version=user.session_version)
    return Token(access_token=access_token)
