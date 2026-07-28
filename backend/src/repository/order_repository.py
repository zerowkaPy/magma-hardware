from sqlalchemy import select, delete, update, insert
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from src.database.models import OrderOrm
from src.api.models.product_model import SpecSchema
from . import repository_logger


class OrderRepository:

    @classmethod
    async def add(cls, *, session: AsyncSession, user_id: int) -> int:
        stmt = (
            insert(OrderOrm)
            .values(
                user_id=user_id
            )
            .returning(OrderOrm.user_id)
        )
        result = await session.execute(stmt)
        order_id = result.scalar_one()
        await session.commit()
        return order_id

    @classmethod
    async def all_for_particular_user(cls, *, session: AsyncSession, user_id: int):
        query = (
            select(OrderOrm)
            .where(OrderOrm.user_id == user_id)
        )
        result = await session.execute(query)
        return result.scalars().all()