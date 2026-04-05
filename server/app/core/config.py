from functools import lru_cache

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
	app_name: str = "ByteCanvas API"
	environment: str = "development"
	debug: bool = True
	api_prefix: str = "/api/v1"

	cors_origins: list[str] = Field(default_factory=lambda: ["http://localhost:5173"])

	supabase_url: str = ""
	supabase_service_role_key: str = ""
	supabase_bucket: str = "generated-images"

	bytez_api_key: str = ""
	bytez_model: str = "stabilityai/stable-diffusion-xl-base-1.0"

	model_config = SettingsConfigDict(
		env_file=".env",
		env_file_encoding="utf-8",
		extra="ignore",
		enable_decoding=False,
	)

	@field_validator("cors_origins", mode="before")
	@classmethod
	def parse_cors_origins(cls, value):
		if isinstance(value, str):
			return [origin.strip() for origin in value.split(",") if origin.strip()]
		return value


@lru_cache
def get_settings() -> Settings:
	return Settings()

