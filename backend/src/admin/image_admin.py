from sqladmin  import ModelView

from src.database.models.image_orm import ImageOrm as image

class ImageAdmin(ModelView, model=image):

    column_list = [
        image.id,
        image.url,
        image.product_id,
        image.product
    ]