from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey, text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..base import BaseModel

if TYPE_CHECKING:
    from .order_orm import OrderOrm
    from .product_orm import ProductOrm

class OrderItemOrm(BaseModel):
    __tablename__ = "order_items"

    order_id: Mapped[int] = mapped_column(ForeignKey("orders.id"))
    product_id: Mapped[int] = mapped_column(ForeignKey("products.id"))
    quantity: Mapped[int] = mapped_column()
    price_at_purchase: Mapped[int] = mapped_column()
    created_at: Mapped[datetime] = mapped_column(server_default=text("TIMEZONE('utc', now())"))
    is_resolved: Mapped[bool] = mapped_column(default=False)

    order: Mapped["OrderOrm"] = relationship(back_populates="items")
    product: Mapped["ProductOrm"] = relationship()