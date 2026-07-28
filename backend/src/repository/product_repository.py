from sqlalchemy import select, delete, update, and_
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from src.database.models import ProductOrm, ImageOrm, SpecOrm
from src.api.models.product_model import SpecSchema
from . import repository_logger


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

    @classmethod
    async def add(cls, session: AsyncSession, *, product: ProductOrm):
        try:
            session.add(product)
            await session.commit()
        except SQLAlchemyError:
            await session.rollback()
            repository_logger.exception(
                "Failed to add product in ProductRepository.add()"
            )
            raise

    @classmethod
    async def edit(
        cls,
        *,
        session: AsyncSession,
        product_id: int,
        product_data: dict | None = None,
        images: list[str] | None = None,
        specs: list[SpecSchema] | None = None,
    ):
        product_data = product_data or {}
        images = images or []
        specs = specs or []

        if "stock_quantity" in product_data:
            product_data["in_stock"] = product_data["stock_quantity"] > 0

        try:
            if product_data:
                await session.execute(
                    update(ProductOrm)
                    .where(ProductOrm.id == product_id)
                    .values(**product_data)
                )

            await session.execute(
                delete(ImageOrm).where(ImageOrm.product_id == product_id)
            )
            if images:
                session.add_all([
                    ImageOrm(product_id=product_id, url=url)
                    for url in images
                ])

            await session.execute(
                delete(SpecOrm).where(SpecOrm.product_id == product_id)
            )
            if specs:
                session.add_all([
                    SpecOrm(
                        product_id=product_id,
                        name=spec.name if hasattr(spec, 'name') else spec.get('name', ''),
                        value=spec.value if hasattr(spec, 'value') else spec.get('value', ''),
                    )
                    for spec in specs
                ])

            await session.commit()

            query = (
                select(ProductOrm)
                .options(
                    selectinload(ProductOrm.specs),
                    selectinload(ProductOrm.images)
                )
                .where(ProductOrm.id == product_id)
            )
            result = await session.execute(query)
            return result.scalar_one()

        except SQLAlchemyError:
            await session.rollback()
            repository_logger.exception("Failed to update product in ProductRepository.edit()")
            raise

    @classmethod
    async def delete_by_slug(cls, session: AsyncSession, *, slug: str):
        try:
            stmt = delete(ProductOrm).where(ProductOrm.slug == slug)
            await session.execute(stmt)
            await session.commit()
        except SQLAlchemyError:
            await session.rollback()
            repository_logger.exception(
                "Failed to delete product in ProductRepository.delete_by_slug()"
            )
            raise

    @classmethod
    async def one_by_id(cls, session: AsyncSession, *, id: int):
        query = (
            select(ProductOrm)
            .options(
                selectinload(ProductOrm.specs),
                selectinload(ProductOrm.images)
            )
            .where(ProductOrm.id == id))
        result = await session.execute(query)
        products = result.scalar_one()
        return products

    @classmethod
    async def all_from_category(cls, session: AsyncSession, *, category: str):
        query = (
            select(ProductOrm)
            .options(
                selectinload(ProductOrm.specs),
                selectinload(ProductOrm.images)
            )
            .where(ProductOrm.category == category))
        result = await session.execute(query)
        products = result.scalars().all()
        return products

    @classmethod
    async def all_filtered(
        cls,
        *,
        session: AsyncSession,
        search: str | None = None,
        category: str | None = None,
        price_min: int | None = None,
        price_max: int | None = None,
    ) -> list[ProductOrm]:
        
        query = select(ProductOrm)
        filters = []

        if search:
            filters.append(ProductOrm.name.ilike(f"%{search}%"))

        if category:
            filters.append(ProductOrm.category == category)

        if price_min is not None:
            filters.append(ProductOrm.price >= price_min)

        if price_max is not None:
            filters.append(ProductOrm.price <= price_max)

        if filters:
            query = query.where(and_(*filters))

        query = query.options(
            selectinload(ProductOrm.specs),
            selectinload(ProductOrm.images)
        )
        result = await session.execute(query)
        return list(result.scalars().all())