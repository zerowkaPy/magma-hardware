import hashlib
from datetime import datetime, timedelta, timezone

import jwt
from sqlalchemy.ext.asyncio import AsyncSession

from src.config import settings
from src.repository.token_repository import TokenRepository
from .. import error


class JWTToken:

    @classmethod
    def create_access_token(cls, user_id: int) -> str:
        now = datetime.now(timezone.utc)

        payload = {
            "sub": str(user_id),
            "type": "access",
            "iat": now,
            "exp": now + timedelta(minutes=settings.ACCESS_TOKEN_MINUTES),
        }

        return jwt.encode(
            payload,
            settings.JWT_SECRET_KEY,
            algorithm=settings.ALGORITHM,
        )

    @classmethod
    def create_refresh_token(cls, user_id: int) -> str:
        now = datetime.now(timezone.utc)

        payload = {
            "sub": str(user_id),
            "type": "refresh",
            "iat": now,
            "exp": now + timedelta(days=settings.REFRESH_TOKEN_DAYS),
        }

        return jwt.encode(
            payload,
            settings.JWT_SECRET_KEY,
            algorithm=settings.ALGORITHM,
        )

    @classmethod
    def create_token_pair(cls, user_id: int) -> tuple[str, str]:
        access = cls.create_access_token(user_id)
        refresh = cls.create_refresh_token(user_id)

        return access, refresh

    @classmethod
    def decode_token(cls, token: str) -> dict:
        payload = jwt.decode(
            token,
            settings.JWT_SECRET_KEY,
            algorithms=[settings.ALGORITHM],
        )

        return payload

    @classmethod
    def verify_access_token(cls, token: str) -> bool:
        try:
            payload = cls.verify_token(token)
        except jwt.ExpiredSignatureError:
            raise error.access_token_expired
        except jwt.InvalidTokenError:
            raise error.auth_error

        if payload["type"] != "access":
            raise ValueError("Invalid token type")

        return True

    @classmethod
    async def verify_refresh_token(cls, token: str, session: AsyncSession) -> bool:
        try:
            payload = cls.verify_token(token)
        except jwt.ExpiredSignatureError:
            raise error.refresh_token_expired
        except jwt.InvalidTokenError:
            raise error.auth_error

        if payload["type"] != "refresh":
            raise ValueError("Invalid token type")

        user_id = int(payload["sub"])
        hashed_token = cls.hash_refresh_token(token)
        result = await TokenRepository.get_by_user_id_and_token(
            session=session,
            user_id=user_id,
            hashed_token=hashed_token)
        return result is not None

    @classmethod
    def verify_token(cls, token: str) -> dict:
        return jwt.decode(
            token,
            settings.JWT_SECRET_KEY,
            algorithms=[settings.ALGORITHM],
        )

    @classmethod
    def hash_refresh_token(cls, token: str) -> str:
        return hashlib.sha256(token.encode("utf-8")).hexdigest()