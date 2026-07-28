from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..base import BaseModel

if TYPE_CHECKING:
    from .order_item_orm import OrderItemOrm

class OrderOrm(BaseModel):
    __tablename__ = "orders"

    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))

    items: Mapped[list["OrderItemOrm"]] = relationship(
        back_populates="order",
        cascade="all, delete-orphan"
    )