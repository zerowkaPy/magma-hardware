from fastapi import Request
from sqlalchemy.ext.asyncio import AsyncSession

from src.repository.user_repository import UserRepository

from .. import error
from ..dependencies.get_db import Session
from ..utils.jwt_token import JWTToken


async def refresh_token(
    request: Request,
    session: Session,
):
    refresh = request.cookies.get("refresh_token")

    if refresh is None:
        raise error.unauthorized_error

    if not await JWTToken.verify_refresh_token(refresh, session):
        raise error.auth_error

    return refresh