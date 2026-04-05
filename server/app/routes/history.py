from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Query

from app.db.supabase_client import SupabaseRepository, get_supabase_repository
from app.models.image_model import DeleteResponse, HistoryResponse, ImageRecord
from app.services.search_service import SearchService

router = APIRouter(prefix="/history", tags=["history"])


@router.get("", response_model=HistoryResponse)
def get_history(
	page: int = Query(default=1, ge=1),
	page_size: int = Query(default=12, ge=1, le=50),
	start_date: date | None = Query(default=None),
	end_date: date | None = Query(default=None),
	repo: SupabaseRepository = Depends(get_supabase_repository),
):
	try:
		service = SearchService(repo)
		result = service.history(
			page=page,
			page_size=page_size,
			start_date=start_date.isoformat() if start_date else None,
			end_date=end_date.isoformat() if end_date else None,
		)
		rows = result.data or []
		total = result.count or 0
		items = [ImageRecord.model_validate(row) for row in rows]
		return HistoryResponse(items=items, total=total, page=page, page_size=page_size)
	except Exception as exc:
		raise HTTPException(status_code=500, detail=str(exc)) from exc


@router.get("/{image_id}", response_model=ImageRecord)
def get_image(
	image_id: str,
	repo: SupabaseRepository = Depends(get_supabase_repository),
):
	try:
		image = repo.get_image(image_id)
		if not image:
			raise HTTPException(status_code=404, detail="Image not found")
		return ImageRecord.model_validate(image)
	except HTTPException:
		raise
	except Exception as exc:
		raise HTTPException(status_code=500, detail=str(exc)) from exc


@router.delete("/{image_id}", response_model=DeleteResponse)
def delete_image(
	image_id: str,
	repo: SupabaseRepository = Depends(get_supabase_repository),
):
	try:
		deleted = repo.delete_image(image_id)
		if not deleted:
			raise HTTPException(status_code=404, detail="Image not found")
		return DeleteResponse(success=True, id=image_id)
	except HTTPException:
		raise
	except Exception as exc:
		raise HTTPException(status_code=500, detail=str(exc)) from exc

