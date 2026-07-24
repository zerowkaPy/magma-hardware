from src.api.models.product_model import ProductCreate, SpecSchema
from src.database.models import ImageOrm, ProductOrm, SpecOrm


def product_schema_to_orm(schema: ProductCreate) -> ProductOrm:
    return ProductOrm(
        slug=schema.slug,
        name=schema.name,
        brand=schema.brand,
        category=schema.category,
        price=schema.price,
        original_price=schema.original_price,
        in_stock=schema.in_stock,
        stock_quantity=schema.stock_quantity,
        rating=schema.rating,
        review_count=schema.review_count,
        description=schema.description,
        highlights=schema.highlights,
        is_featured=schema.is_featured,
        is_popular=schema.is_popular,
        is_new=schema.is_new,
        discount_percentage=schema.discount_percentage,

        images=[
            ImageOrm(url=url)
            for url in schema.images
        ],

        specs=[
            SpecOrm(
                name=spec.name,
                value=spec.value
            )
            for spec in schema.specs
        ]
    )

def product_data(schema: ProductCreate):
    return schema.model_dump(
    exclude={"images", "specs"},
    exclude_unset=True,
    )

def images_data(*, images: list[str], product_id: int):
    return [ImageOrm(url=image, product_id=product_id) for image in images]

def specs_data(*, specs: list[SpecSchema], product_id: int):
    return [SpecOrm(name=spec.name, value=spec.value, product_id=product_id) for spec in specs]