from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    DATABASE_URL: str
    JWT_SECRET: str
    HUGGING_FACE_TOKEN: Optional[str] = None
    WHISPER_MODEL_SIZE: str = "large-v3"
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000
    GEMINI_API_KEY: Optional[str] = None

    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()
