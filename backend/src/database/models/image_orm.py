from typing import TYPE_CHECKING

from sqlalchemy import ForeignKey
from sqlalchemy.orm import mapped_column, Mapped, relationship

from ..base import BaseModel

if TYPE_CHECKING:
    from .product_orm import ProductOrm

class ImageOrm(BaseModel):
    __tablename__ = "images"

    url: Mapped[str]
    
    product_id: Mapped[int] = mapped_column(
        ForeignKey("products.id", ondelete="CASCADE"),
    )
    product: Mapped["ProductOrm"] = relationship(back_populates="images")