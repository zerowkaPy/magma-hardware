from typing import Annotated

from fastapi import APIRouter, Depends, Path, Query
from fastapi.exceptions import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from src.repository.product_repository import ProductRepository

from ..dependencies.get_db import Session
from ..models.product_model import ProductCreate, ProductResponse
from ..utils.product_mapper import (
    images_data,
    product_data,
    product_schema_to_orm,
    specs_data,
)

product_router = APIRouter()

@product_router.get("/products")
async def get_products(
    session: Session,
    search: str | None = Query(default=None),
    category: str | None = Query(default=None),
    price_min: int | None = Query(default=None),
    price_max: int | None = Query(default=None)):

    products = await ProductRepository.all_filtered(
        session=session,
        search=search,
        category=category,
        price_min=price_min,
        price_max=price_max)

    return [ProductResponse.model_validate(product) for product in products]

@product_router.get("/products/{slug}")
async def one_product(
    session: Session,
    slug: str = Path()):

    product = await ProductRepository.one_by_slug(session, slug=slug)

    return ProductResponse.model_validate(product)

@product_router.post("/products")
async def add_product(
    session: Session,
    product: ProductCreate):

    product_orm = product_schema_to_orm(product)
    name = product_orm.name
    await ProductRepository.add(session, product=product_orm)
    return {"name": name}

@product_router.put("/products/{slug}")
async def edit_product(
    session: Session,
    product: ProductCreate,
    slug: str = Path()
):
    product_orm = await ProductRepository.one_by_slug(session, slug=slug)
    product_new = product_data(product)

    result = await ProductRepository.edit(
        session=session,
        product_id=product_orm.id,
        product_data=product_new,
        images=product.images,
        specs=product.specs
    )

    if not result:
        raise HTTPException(status_code=400, detail="Failed to update the product.")
        
    return ProductResponse.model_validate(result)

@product_router.delete("/products/{slug}", status_code=204)
async def delete_product(
    session: Session,
    slug: str = Path()
):
    await ProductRepository.delete_by_slug(session, slug=slug)