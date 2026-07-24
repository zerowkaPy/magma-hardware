from fastapi import FastAPI

def import_routers(app: FastAPI):
    from ..handlers.product_handler import product_router

    app.include_router(product_router)