from typing import Any

from sqlalchemy import delete, insert, select, update
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from src.api.models.product_model import SpecSchema
from src.database.models.user_orm import RegisterType, UserOrm

from . import repository_logger


class UserRepository:

    @classmethod
    async def add_from_google(cls, *, session: AsyncSession, userinfo: dict[str, Any]):
        google_id = userinfo["sub"]
        email = userinfo["email"]
        email_verified = userinfo["email_verified"]
        first_name = userinfo["given_name"]
        last_name = userinfo["family_name"]

        stmt = (
            insert(UserOrm)
            .values(
                google_id=google_id,
                email=email,
                email_verified=email_verified,
                first_name=first_name,
                last_name=last_name,
                register_type=RegisterType.google
            )
            .returning(UserOrm)
        )
        result = await session.execute(stmt)
        await session.commit()
        return result.scalar_one()

    @classmethod
    async def add_from_us(
        cls,
        *,
        session: AsyncSession,
        email: str,
        hashed_password: str,
        first_name: str,
        last_name: str):

        email_verified = True

        stmt = (
            insert(UserOrm)
            .values(
                email=email,
                email_verified=email_verified,
                hashed_password=hashed_password,
                first_name=first_name,
                last_name=last_name,
                register_type=RegisterType.our
            )
            .returning(UserOrm)
        )
        result = await session.execute(stmt)
        user = result.scalar_one()
        await session.commit()
        return user

    @classmethod
    async def get_or_create_google_user(cls, *, session: AsyncSession, userinfo: dict[str, Any]):
        email = userinfo["email"]

        query = select(UserOrm).where(UserOrm.email == email)
        result = await session.execute(query)
        user = result.scalar_one_or_none()
        if user is None:
            user = await cls.add_from_google(session=session, userinfo=userinfo)
        return user

    @classmethod
    async def get_our_user(
        cls,
        *,
        session: AsyncSession,
        email: str,
        ):
      
        query = select(UserOrm).where(
            UserOrm.email == email
            )
        result = await session.execute(query)
        user = result.scalar_one_or_none()
        return user

    @classmethod
    async def get_by_id(
        cls,
        *,
        session: AsyncSession,
        id: int
        ):
    
        query = select(UserOrm).where(
            UserOrm.id == id
            )
        result = await session.execute(query)
        user = result.scalar_one_or_none()
        return user