import logging
import sys

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import PostgresDsn

def setup_logging():
    logging.basicConfig(level=logging.INFO, stream=sys.stdout)

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8"
    )
    POSTGRES_URL: PostgresDsn = Field()
    POSTGRES_PASSWORD: int = Field()
    POSTGRES_URL_ALEMBIC: PostgresDsn = Field()
    GOOGLE_CLIENT_ID: str = Field()
    GOOGLE_CLIENT_SECRET: str = Field()
    SESSION_SECRET_KEY: str = Field()
    JWT_SECRET_KEY: str = Field()
    ALGORITHM: str = Field()
    ACCESS_TOKEN_MINUTES: int = Field()
    REFRESH_TOKEN_DAYS: int = Field()
    FRONTEND_REDIRECT_URL: str = Field()
    FRONTEND_URL: str = Field()

settings = Settings() # type: ignore