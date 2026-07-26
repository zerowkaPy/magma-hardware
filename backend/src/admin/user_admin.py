from sqladmin  import ModelView
from wtforms import TextAreaField

from src.database.models import UserOrm as us

class UserAdmin(ModelView, model=us):

    column_list = [
        us.id,
        us.email,
        us.hashed_password,
        us.first_name,
        us.last_name,
    ]
