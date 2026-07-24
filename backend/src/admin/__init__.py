from .product_admin import ProductAdmin
from .spec_admin import SpecAdmin
from .image_admin import ImageAdmin


def add_views(admin):
    admin.add_model_view(ProductAdmin)
    admin.add_model_view(SpecAdmin)
    admin.add_model_view(ImageAdmin)