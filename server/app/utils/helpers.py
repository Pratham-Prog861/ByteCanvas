from datetime import UTC, datetime


def utc_now_iso() -> str:
	return datetime.now(UTC).isoformat()


def extension_from_mime(mime_type: str) -> str:
	mapping = {
		"image/png": "png",
		"image/jpeg": "jpg",
		"image/webp": "webp",
	}
	return mapping.get(mime_type, "png")

