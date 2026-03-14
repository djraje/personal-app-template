from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql://postgres:postgres@localhost:5432/myapp"
    api_key: str = "dev-key"
    environment: str = "development"
    frontend_url: str = "http://localhost:5173"
    extra_cors_origins: str = ""

    @property
    def db_url(self) -> str:
        # Railway uses postgres:// but SQLAlchemy needs postgresql://
        url = self.database_url
        if url.startswith("postgres://"):
            url = url.replace("postgres://", "postgresql://", 1)
        return url

    @property
    def cors_origins(self) -> list[str]:
        origins = [self.frontend_url]
        if self.extra_cors_origins:
            origins += [o.strip() for o in self.extra_cors_origins.split(",") if o.strip()]
        return origins

    class Config:
        env_file = ".env"


settings = Settings()
