import json
from dataclasses import dataclass
from urllib.parse import urlencode
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from app.core.config import get_settings


@dataclass
class QueryResult:
	data: list[dict]
	count: int


class SupabaseRepository:
	def __init__(self):
		self.settings = get_settings()
		if not self.settings.supabase_url or not self.settings.supabase_service_role_key:
			raise RuntimeError("Supabase environment variables are missing")
		if self.settings.supabase_service_role_key.startswith("sb_publishable_"):
			raise RuntimeError(
				"SUPABASE_SERVICE_ROLE_KEY is using a publishable key. Use the service_role secret key from Supabase project settings."
			)
		if self.settings.supabase_service_role_key.startswith("sb_anon_"):
			raise RuntimeError(
				"SUPABASE_SERVICE_ROLE_KEY is using an anon key. Use the service_role secret key from Supabase project settings."
			)

	def _headers(self, content_type: str | None = None, include_count: bool = False) -> dict[str, str]:
		headers = {
			"apikey": self.settings.supabase_service_role_key,
			"Authorization": f"Bearer {self.settings.supabase_service_role_key}",
		}
		if content_type:
			headers["Content-Type"] = content_type
		if include_count:
			headers["Prefer"] = "count=exact"
		return headers

	def _request(self, method: str, url: str, headers: dict[str, str], body: bytes | None = None):
		request = Request(url, method=method, headers=headers, data=body)
		try:
			with urlopen(request, timeout=30) as response:  # nosec B310
				text = response.read().decode("utf-8") if response.length != 0 else ""
				return text, dict(response.headers)
		except HTTPError as exc:
			error_body = ""
			try:
				error_body = exc.read().decode("utf-8")
			except Exception:
				error_body = ""
			raise RuntimeError(
				f"Supabase request failed ({exc.code} {exc.reason}) for {method} {url}. {error_body}"
			) from exc

	def upload_image(self, image_bytes: bytes, storage_path: str, mime_type: str) -> str:
		url = f"{self.settings.supabase_url}/storage/v1/object/{self.settings.supabase_bucket}/{storage_path}"
		headers = self._headers(content_type=mime_type)
		headers["x-upsert"] = "true"
		self._request("POST", url, headers, image_bytes)
		return (
			f"{self.settings.supabase_url}/storage/v1/object/public/"
			f"{self.settings.supabase_bucket}/{storage_path}"
		)

	def insert_image(self, payload: dict):
		url = f"{self.settings.supabase_url}/rest/v1/images"
		body = json.dumps(payload).encode("utf-8")
		self._request("POST", url, self._headers(content_type="application/json"), body)

	def _query_images(
		self,
		page: int,
		page_size: int,
		start_date: str | None = None,
		end_date: str | None = None,
		text_query: str | None = None,
	) -> QueryResult:
		offset = (page - 1) * page_size
		params = {
			"select": "*",
			"order": "created_at.desc",
			"limit": str(page_size),
			"offset": str(offset),
		}
		if text_query:
			params["prompt"] = f"ilike.*{text_query}*"
		if start_date:
			params["created_at"] = f"gte.{start_date}T00:00:00Z"
		if end_date:
			params["created_at"] = f"lte.{end_date}T23:59:59Z"

		query = urlencode(params)
		url = f"{self.settings.supabase_url}/rest/v1/images?{query}"
		text, headers = self._request("GET", url, self._headers(include_count=True))
		rows = json.loads(text) if text else []

		content_range = headers.get("Content-Range", "")
		total = 0
		if "/" in content_range:
			try:
				total = int(content_range.split("/")[-1])
			except ValueError:
				total = len(rows)
		else:
			total = len(rows)

		return QueryResult(data=rows, count=total)

	def list_images(self, page: int, page_size: int, start_date: str | None = None, end_date: str | None = None):
		return self._query_images(page, page_size, start_date=start_date, end_date=end_date)

	def search_images(
		self,
		text_query: str,
		page: int,
		page_size: int,
		start_date: str | None = None,
		end_date: str | None = None,
	):
		return self._query_images(
			page,
			page_size,
			start_date=start_date,
			end_date=end_date,
			text_query=text_query,
		)

	def delete_image(self, image_id: str):
		select_url = f"{self.settings.supabase_url}/rest/v1/images?select=storage_path&id=eq.{image_id}&limit=1"
		text, _ = self._request("GET", select_url, self._headers())
		rows = json.loads(text) if text else []
		if not rows:
			return False

		storage_path = rows[0].get("storage_path")
		if storage_path:
			try:
				remove_url = f"{self.settings.supabase_url}/storage/v1/object/{self.settings.supabase_bucket}/{storage_path}"
				self._request("DELETE", remove_url, self._headers())
			except RuntimeError as exc:
				if "404" not in str(exc):
					raise

		delete_url = f"{self.settings.supabase_url}/rest/v1/images?id=eq.{image_id}"
		self._request("DELETE", delete_url, self._headers())
		return True

	def get_image(self, image_id: str):
		url = f"{self.settings.supabase_url}/rest/v1/images?id=eq.{image_id}&limit=1"
		text, _ = self._request("GET", url, self._headers())
		rows = json.loads(text) if text else []
		return rows[0] if rows else None


def get_supabase_repository() -> SupabaseRepository:
	return SupabaseRepository()

