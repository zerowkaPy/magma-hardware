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

def product_data(product: ProductCreate) -> dict:
    raw_dict = product.model_dump(
        exclude={"images", "specs"},
        exclude_unset=True,
        by_alias=False
    )
    
    mapping = {
        "originalPrice": "original_price",
        "original_price": "original_price",
        "discountPercentage": "discount_percentage",
        "discount_percentage": "discount_percentage",
        "stockQuantity": "stock_quantity",
        "stock_quantity": "stock_quantity",
        "inStock": "in_stock",
        "in_stock": "in_stock",
        "isNew": "is_new",
        "is_new": "is_new",
        "isPopular": "is_popular",
        "is_popular": "is_popular",
        "isFeatured": "is_featured",
        "is_featured": "is_featured",
        "reviewCount": "review_count",
        "review_count": "review_count",
    }

    formatted_data = {}
    for key, value in raw_dict.items():
        db_key = mapping.get(key, key)
        formatted_data[db_key] = value

    if "stock_quantity" in formatted_data:
        formatted_data["in_stock"] = formatted_data["stock_quantity"] > 0

    return formatted_data

def images_data(*, images: list[str], product_id: int):
    return [ImageOrm(url=image, product_id=product_id) for image in images]

def specs_data(*, specs: list[SpecSchema], product_id: int):
    return [SpecOrm(name=spec.name, value=spec.value, product_id=product_id) for spec in specs]