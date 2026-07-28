from datetime import datetime
from enum import StrEnum
from typing import TYPE_CHECKING

from sqlalchemy import Enum, text
from sqlalchemy.dialects.postgresql import ARRAY, TEXT
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..base import BaseModel

if TYPE_CHECKING:
    from .image_orm import ImageOrm
    from .spec_orm import SpecOrm

class ProductCategory(StrEnum):
    gpu = 'gpu'
    cpu =  'cpu'
    motherboard = 'motherboard'
    ram = 'ram'
    storage = 'storage'
    cooling = 'cooling'
    power = 'power'
    case = 'case'
    prebuilt = 'prebuilt'
    peripherals = 'peripherals'

class ProductOrm(BaseModel):

    __tablename__ = "products"
    
    slug: Mapped[str]
    name: Mapped[str]
    brand: Mapped[str]
    category: Mapped[ProductCategory] = mapped_column(Enum(ProductCategory))
    price: Mapped[int]
    original_price: Mapped[int | None]
    in_stock: Mapped[bool]
    stock_quantity: Mapped[int]
    rating: Mapped[int] = mapped_column(default=0)
    review_count: Mapped[int] = mapped_column(default=0)
    description: Mapped[str]
    highlights: Mapped[list[str]] = mapped_column(ARRAY(TEXT))
    is_featured: Mapped[bool | None]
    is_popular: Mapped[bool | None]
    is_new: Mapped[bool | None]
    discount_percentage: Mapped[int | None]
    created_at: Mapped[datetime] = mapped_column(server_default=text("TIMEZONE('utc', now())"))

    specs: Mapped[list["SpecOrm"]] = relationship(
        back_populates="product",
        cascade="all, delete-orphan"
    )
    images: Mapped[list["ImageOrm"]] = relationship(
        back_populates="product",
        cascade="all, delete-orphan"
    )

    def __str__(self):
        return f"{self.name}"

# export interface Product {
#   id: string;
#   slug: string;
#   name: string;
#   brand: string;
#   category: ProductCategory;
#   price: number;
#   originalPrice?: number;
#   inStock: boolean;
#   stockQuantity: number;
#   rating: number;
#   reviewCount: number;
#   images: string[];
#   description: string;
#   highlights: string[];
#   specs: SpecItem[];
#   isFeatured?: boolean;
#   isPopular?: boolean;
#   isNew?: boolean;
#   discountPercentage?: number;
#   createdAt: string;
# }


# export type ProductCategory =
#   | 'gpu'
#   | 'cpu'
#   | 'motherboard'
#   | 'ram'
#   | 'storage'
#   | 'cooling'
#   | 'power'
#   | 'case'
#   | 'prebuilt'
#   | 'peripherals';

# export interface SpecItem {
#   name: string;
#   value: string;
# }

# export interface Review {
#   id: string;
#   userId: string;
#   userName: string;
#   userAvatar?: string;
#   rating: number;
#   title: string;
#   comment: string;
#   date: string;
#   verifiedPurchase: boolean;
# }

# export interface Product {
#   id: string;
#   slug: string;
#   name: string;
#   brand: string;
#   category: ProductCategory;
#   price: number;
#   originalPrice?: number;
#   inStock: boolean;
#   stockQuantity: number;
#   rating: number;
#   reviewCount: number;
#   images: string[];
#   description: string;
#   highlights: string[];
#   specs: SpecItem[];
#   isFeatured?: boolean;
#   isPopular?: boolean;
#   isNew?: boolean;
#   discountPercentage?: number;
#   createdAt: string;
# }