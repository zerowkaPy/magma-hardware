from fastapi import FastAPI


def import_routers(app: FastAPI):
    from ..handlers.auth_handler import auth_router
    from ..handlers.order_handler import order_router
    from ..handlers.product_handler import product_router

    app.include_router(product_router)
    app.include_router(auth_router)
    app.include_router(order_router)