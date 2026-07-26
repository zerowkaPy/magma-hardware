from typing import Any

from sqlalchemy import delete, insert, select, update, and_
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from src.api.models.product_model import SpecSchema
from src.database.models import TokenOrm

from . import repository_logger

class TokenRepository:

    @classmethod
    async def add_refresh(cls, *, session: AsyncSession, user_id: int, hashed_token: str):
        stmt = (
            insert(TokenOrm)
            .values(
                user_id=user_id,
                hashed_token=hashed_token
                )
            .returning(TokenOrm)
            )
        result = await session.execute(stmt)
        token = result.scalar_one()
        await session.commit()
        return token

    @classmethod
    async def mark_all_as_expired(cls, *, session: AsyncSession, user_id: int):
        stmt = (
            update(TokenOrm)
            .where(TokenOrm.user_id == user_id)
            .values(is_expired=True)
        )
        await session.execute(stmt)
        await session.commit()

    @classmethod
    async def get_by_user_id_and_token(cls, *, session: AsyncSession, user_id: int, hashed_token: str):
        query = (
            select(TokenOrm)
            .where(and_(
                TokenOrm.user_id == user_id,
                TokenOrm.hashed_token == hashed_token))
        )
        result = await session.execute(query)
        return result.scalar_one_or_none()
