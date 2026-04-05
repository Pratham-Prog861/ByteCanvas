from datetime import date, datetime

from pydantic import BaseModel, Field


class ErrorResponse(BaseModel):
	detail: str
	code: str | None = None


class GenerateImageRequest(BaseModel):
	prompt: str = Field(min_length=3, max_length=500)


class ImageMetadata(BaseModel):
	mime_type: str = "image/png"
	model: str


class ImageRecord(BaseModel):
	id: str
	prompt: str
	image_url: str
	storage_path: str
	created_at: datetime
	metadata: ImageMetadata


class HistoryResponse(BaseModel):
	items: list[ImageRecord]
	total: int
	page: int
	page_size: int


class SearchQueryParams(BaseModel):
	q: str = ""
	start_date: date | None = None
	end_date: date | None = None
	page: int = Field(default=1, ge=1)
	page_size: int = Field(default=12, ge=1, le=50)


class DeleteResponse(BaseModel):
	success: bool
	id: str

