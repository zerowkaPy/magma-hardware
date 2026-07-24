from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from src.database.models.product_orm import ProductOrm


class ProductRepository:

    @classmethod
    async def all(cls, session: AsyncSession):
        query = (
            select(ProductOrm)
            .options(
                selectinload(ProductOrm.specs),
                selectinload(ProductOrm.images)
            ))
        result = await session.execute(query)
        products = result.scalars().all()
        return products

    @classmethod
    async def all_like(cls, session: AsyncSession, *, search: str):
        query = (
                    select(ProductOrm)
                    .options(
                        selectinload(ProductOrm.specs),
                        selectinload(ProductOrm.images)
                    )
                    .where(ProductOrm.name.ilike(f"%{search}%")))
        result = await session.execute(query)
        products = result.scalars().all()
        return products

    @classmethod
    async def one_by_slug(cls, session: AsyncSession, *, slug: str):
        query = (
                    select(ProductOrm)
                    .options(
                        selectinload(ProductOrm.specs),
                        selectinload(ProductOrm.images)
                    )
                    .where(ProductOrm.slug == slug))
        result = await session.execute(query)
        products = result.scalar_one()
        return products