from sqladmin  import ModelView

from src.database.models.spec_orm import SpecOrm as spec

class SpecAdmin(ModelView, model=spec):

    column_list = [
        spec.id,
        spec.name,
        spec.value,
        spec.product_id,
        spec.product
    ]