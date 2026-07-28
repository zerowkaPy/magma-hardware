from datetime import datetime

from pydantic import BaseModel, ConfigDict


class UserModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    register_type: str #"google" or "our"
    role_type: str #"customer" or "admin"
    google_id: str | None
    email: str
    email_verified: bool
    hashed_password: str | None
    first_name: str | None
    last_name: str | None
    created_at: datetime
