from fastapi import FastAPI

def import_routers(app: FastAPI):
    from ..handlers.product_handler import product_router
    from ..handlers.auth_handler import auth_router

    app.include_router(product_router)
    app.include_router(auth_router)