from datetime import datetime
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException

from app.db.supabase_client import SupabaseRepository, get_supabase_repository
from app.models.image_model import GenerateImageRequest, ImageMetadata, ImageRecord
from app.services.bytez_service import BytezService, get_bytez_service
from app.utils.helpers import extension_from_mime, utc_now_iso

router = APIRouter(prefix="/generate", tags=["generate"])


@router.post("", response_model=ImageRecord)
def generate_image(
	body: GenerateImageRequest,
	bytez_service: BytezService = Depends(get_bytez_service),
	repo: SupabaseRepository = Depends(get_supabase_repository),
):
	try:
		image_bytes, mime_type = bytez_service.generate_image(body.prompt)
		image_id = str(uuid4())
		extension = extension_from_mime(mime_type)
		storage_path = f"{image_id}.{extension}"

		image_url = repo.upload_image(
			image_bytes=image_bytes,
			storage_path=storage_path,
			mime_type=mime_type,
		)

		payload = {
			"id": image_id,
			"prompt": body.prompt,
			"image_url": image_url,
			"storage_path": storage_path,
			"created_at": utc_now_iso(),
			"metadata": {
				"mime_type": mime_type,
				"model": bytez_service.settings.bytez_model,
			},
		}
		repo.insert_image(payload)

		return ImageRecord(
			id=image_id,
			prompt=body.prompt,
			image_url=image_url,
			storage_path=storage_path,
			created_at=datetime.fromisoformat(payload["created_at"]),
			metadata=ImageMetadata(
				mime_type=mime_type,
				model=bytez_service.settings.bytez_model,
			),
		)
	except Exception as exc:
		raise HTTPException(status_code=500, detail=str(exc)) from exc

