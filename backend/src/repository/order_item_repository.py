from sqlalchemy import select, delete, update, insert
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from src.database.models import OrderItemOrm, ProductOrm
from src.api.models.product_model import SpecSchema
from . import repository_logger


class OrderItemRepository:

    @classmethod
    async def add(
        cls,
        *,
        session: AsyncSession,
        order_id: int,
        product_id: int,
        quantity: int,
    ):

        subq = (
            select(ProductOrm.price)
            .where(ProductOrm.id == product_id)
        )
        stmt = (
            insert(OrderItemOrm)
            .values(
                order_id=order_id,
                product_id=product_id,
                quantity=quantity,
                price_at_purchase=subq
            )
        )
        await session.execute(stmt)
        await session.commit()

    @classmethod
    async def all_for_one_order(
        cls,
        *,
        session: AsyncSession,
        order_id: int,
    ):

        stmt = (
            select(OrderItemOrm)
            .where(OrderItemOrm.order_id == order_id)
            .options(
                selectinload(OrderItemOrm.product)
            )
        )
        result = await session.execute(stmt)
        return result.scalars().all()
