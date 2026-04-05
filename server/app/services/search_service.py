from app.db.supabase_client import SupabaseRepository


class SearchService:
	def __init__(self, repo: SupabaseRepository):
		self.repo = repo

	def history(self, page: int, page_size: int, start_date: str | None, end_date: str | None):
		return self.repo.list_images(page, page_size, start_date=start_date, end_date=end_date)

	def search(self, query: str, page: int, page_size: int, start_date: str | None, end_date: str | None):
		return self.repo.search_images(query, page, page_size, start_date=start_date, end_date=end_date)

