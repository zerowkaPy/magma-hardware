from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator

from src.database.models import ImageOrm
from src.database.models.product_orm import ProductCategory
from .product_model import ProductResponse


class OrderItem(BaseModel):
    product_id: int
    quantity: int
    name: str
    slug: str
    price: int
    is_resolved: bool

class OrderReturnModel(BaseModel):
    order_id: int
    user_id: int
    items: list[OrderItem]

