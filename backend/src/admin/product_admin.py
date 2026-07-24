from sqladmin  import ModelView
from wtforms import TextAreaField

from src.database.models.product_orm import ProductOrm as pr

class ProductAdmin(ModelView, model=pr):

    column_list = [
        pr.id,
        pr.category,
        pr.name,
        pr.brand
    ]

    form_columns = [
        pr.id,
        pr.category,
        pr.name,
        pr.brand,
        pr.slug,
        pr.price,
        pr.original_price,
        pr.in_stock,
        pr.stock_quantity,
        pr.rating,
        pr.review_count,
        pr.description,
        pr.highlights,
        pr.is_featured,
        pr.is_popular,
        pr.is_new,
        pr.discount_percentage,
        pr.created_at,
        pr.specs,
        pr.images
    ]
    form_overrides = {
        "description": TextAreaField,
    }
    form_widget_args = {
    "description": {
        "rows": 40,
    }
}