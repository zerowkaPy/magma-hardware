from sqladmin import Admin

from .product_admin import ProductAdmin
from .spec_admin import SpecAdmin
from .image_admin import ImageAdmin
from .user_admin import UserAdmin
from .token_admin import TokenAdmin

def add_views(admin: Admin):
    admin.add_model_view(ProductAdmin)
    admin.add_model_view(SpecAdmin)
    admin.add_model_view(ImageAdmin)
    admin.add_model_view(UserAdmin)
    admin.add_model_view(TokenAdmin)