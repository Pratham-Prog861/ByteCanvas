from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Query

from app.db.supabase_client import SupabaseRepository, get_supabase_repository
from app.models.image_model import HistoryResponse, ImageRecord
from app.services.search_service import SearchService

router = APIRouter(prefix="/search", tags=["search"])


@router.get("", response_model=HistoryResponse)
def search_images(
	q: str = Query(default=""),
	page: int = Query(default=1, ge=1),
	page_size: int = Query(default=12, ge=1, le=50),
	start_date: date | None = Query(default=None),
	end_date: date | None = Query(default=None),
	repo: SupabaseRepository = Depends(get_supabase_repository),
):
	try:
		service = SearchService(repo)
		result = service.search(
			query=q,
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

