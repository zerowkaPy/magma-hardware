from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator

from src.database.models import ImageOrm
from src.database.models.product_orm import ProductCategory


class SpecSchema(BaseModel):
    name: str
    value: str

    model_config = ConfigDict(from_attributes=True)


class ProductResponse(BaseModel):
    id: int
    slug: str
    name: str
    brand: str
    category: ProductCategory
    price: int

    original_price: int | None = Field(
        validation_alias="original_price",
        serialization_alias="originalPrice",
    )

    in_stock: bool = Field(
        serialization_alias="inStock",
    )

    stock_quantity: int = Field(
        serialization_alias="stockQuantity",
    )

    rating: int

    review_count: int = Field(
        serialization_alias="reviewCount",
    )

    description: str

    highlights: list[str]

    images: list[str]

    specs: list[SpecSchema]

    is_featured: bool | None = Field(
        serialization_alias="isFeatured",
    )

    is_popular: bool | None = Field(
        serialization_alias="isPopular",
    )

    is_new: bool | None = Field(
        serialization_alias="isNew",
    )

    discount_percentage: int | None = Field(
        serialization_alias="discountPercentage",
    )

    created_at: datetime = Field(
        serialization_alias="createdAt",
    )

    model_config = ConfigDict(from_attributes=True)

    @field_validator("images", mode="before")
    @classmethod
    def convert_images(cls, images):
        return [
            image.url 
            for image in images
        ]

class ProductCreate(BaseModel):
    slug: str
    name: str
    brand: str
    category: ProductCategory
    price: int

    original_price: int | None = Field(
        validation_alias="original_price",
        serialization_alias="originalPrice",
        default=None
    )

    in_stock: bool = Field(
        serialization_alias="inStock",
        default=False
    )

    stock_quantity: int = Field(
        serialization_alias="stockQuantity",
        default=False
    )

    rating: int

    review_count: int = Field(
        serialization_alias="reviewCount",
        default=0
    )

    description: str

    highlights: list[str]

    images: list[str]

    specs: list[SpecSchema]

    is_featured: bool | None = Field(
        serialization_alias="isFeatured",
        default=None
    )

    is_popular: bool | None = Field(
        serialization_alias="isPopular",
        default=None
    )

    is_new: bool | None = Field(
        serialization_alias="isNew",
        default=None
    )

    discount_percentage: int | None = Field(
        serialization_alias="discountPercentage",
        default=None
    )

    model_config = ConfigDict(from_attributes=True)
