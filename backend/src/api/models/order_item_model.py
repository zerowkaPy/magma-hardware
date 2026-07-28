from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator

from src.database.models import ImageOrm
from src.database.models.product_orm import ProductCategory


class OrderItemModel(BaseModel):
    product_id: int
    quantity: int