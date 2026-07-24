from typing import Annotated

from fastapi import APIRouter, Depends, Query, Path
from sqlalchemy.ext.asyncio import AsyncSession

from src.repository.product_repository import ProductRepository

from ..dependencies.get_db import get_db
from ..models.product_model import ProductSchema

product_router = APIRouter()

Session = Annotated[AsyncSession, Depends(get_db)]

@product_router.get("/products")
async def get_products(
    session: Session,
    search: str | None = Query(default=None)):

    if search:
        products = await ProductRepository.all_like(session, search=search)
    else:
        products = await ProductRepository.all(session)

    return [ProductSchema.model_validate(product) for product in products]

@product_router.get("/products/{slug}")
async def one_product(
    session: Session,
    slug: str = Path()):

    product = await ProductRepository.one_by_slug(session, slug=slug)

    return ProductSchema.model_validate(product)