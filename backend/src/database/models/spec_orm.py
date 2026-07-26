from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..base import BaseModel

if TYPE_CHECKING:
    from .product_orm import ProductOrm

class SpecOrm(BaseModel):
    __tablename__ = "specs"

    name: Mapped[str]
    value: Mapped[str]

    product_id: Mapped[int] = mapped_column(ForeignKey("products.id", ondelete="CASCADE"))
    product: Mapped["ProductOrm"] = relationship(back_populates="specs")

