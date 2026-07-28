from typing import Annotated

from fastapi import Request, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from src.repository.user_repository import UserRepository
from src.database.models import UserOrm

from .. import error
from ..utils.jwt_token import JWTToken
from ..dependencies.get_db import Session


async def get_current_user(
    request: Request,
    session: Session,
):
    access = request.cookies.get("access_token")

    if access is None:
        raise error.unauthorized_error

    if not JWTToken.verify_access_token(access):
        raise error.auth_error

    payload = JWTToken.decode_token(access)
    user_id = int(payload["sub"])
    user = await UserRepository.get_by_id(
        session=session,
        id=user_id,
    )

    if user is None:
        raise error.unauthorized_error

    return user

CurrentUser = Annotated[UserOrm, Depends(get_current_user)]