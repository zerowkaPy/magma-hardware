from datetime import datetime
from enum import StrEnum

from sqlalchemy import Boolean, Enum, String, text
from sqlalchemy.orm import Mapped, mapped_column

from src.database.base import BaseModel


class RegisterType(StrEnum):
    our = "our"
    google = "google"

class RoleType(StrEnum):
    customer = "customer"
    admin = "admin"

class UserOrm(BaseModel):
    __tablename__ = "users"

    register_type: Mapped[RegisterType] = mapped_column(Enum(RegisterType))
    role_type: Mapped[RoleType] = mapped_column(Enum(RoleType), server_default=RoleType.customer)
    google_id: Mapped[str | None] = mapped_column(
        String(64),
        unique=True,
    )

    email: Mapped[str] = mapped_column(
        String(255),
        unique=True,
    )

    email_verified: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
    )

    hashed_password: Mapped[str | None] = mapped_column()

    first_name: Mapped[str | None] = mapped_column(
        String(100),
    )

    last_name: Mapped[str | None] = mapped_column(
        String(100),
    )

    created_at: Mapped[datetime] = mapped_column(server_default=text("TIMEZONE('utc', now())"))