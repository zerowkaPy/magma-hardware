from pydantic import BaseModel


class CredentialRegisterModel(BaseModel):
    email: str
    password: str
    first_name: str
    last_name: str

class CredentialLoginModel(BaseModel):
    email: str
    password: str