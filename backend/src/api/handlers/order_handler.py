from typing import Annotated

from fastapi import APIRouter, Depends, Path, Query
from fastapi.exceptions import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from src.repository.order_repository import OrderRepository
from src.repository.order_item_repository import OrderItemRepository


from ..dependencies.get_db import Session
from ..dependencies.get_current_user import CurrentUser
from ..models.order_item_model import OrderItemModel
from ..models.order_model import OrderItem, OrderReturnModel

order_router = APIRouter()

@order_router.post("/order")
async def add_order(
    session: Session,
    user: CurrentUser,
    items: list[OrderItemModel]):

    order_id = await OrderRepository.add(session=session, user_id=user.id)

    for item in items:
        await OrderItemRepository.add(
            session=session,
            order_id=order_id,
            product_id=item.product_id,
            quantity=item.quantity
        )
    return {"detail" : "successfully created new order."}

@order_router.get("/order")
async def get_all_user_orders(
    session: Session,
    user: CurrentUser,
):
    orders = await OrderRepository.all_for_particular_user(
        session=session,
        user_id=user.id)

    order_list = []
    for order in orders:
        order_items = await OrderItemRepository.all_for_one_order(
            session=session,
            order_id=order.id)
        items = []
        for item in order_items:
            product = item.product
            items.append(
                OrderItem(
                    product_id=product.id,
                    quantity=item.quantity,
                    name=product.name,
                    slug=product.slug,
                    price=item.price_at_purchase,
                    is_resolved=item.is_resolved
                )
            )
        order_obj = OrderReturnModel(
                    order_id=order.id,
                    user_id=order.user_id,
                    items=items
                )
        order_list.append(order_obj)
    return {"orders" : order_list}