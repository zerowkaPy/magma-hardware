from sqladmin  import ModelView
from wtforms import TextAreaField

from src.database.models import TokenOrm as tk

class TokenAdmin(ModelView, model=tk):

    column_list = [
        tk.user_id,
        tk.hashed_token,
        tk.is_expired,
        tk.created_at
    ]
