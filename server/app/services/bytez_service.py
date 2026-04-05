import base64
from urllib.request import Request, urlopen

from app.core.config import get_settings

try:
	from bytez import Bytez
except ImportError:  # pragma: no cover
	Bytez = None


class BytezService:
	def __init__(self):
		self.settings = get_settings()

	def _download(self, url: str) -> bytes:
		request = Request(url, headers={"User-Agent": "bytecanvas/1.0"})
		with urlopen(request, timeout=30) as response:  # nosec B310
			return response.read()

	def _extract_output(self, output) -> tuple[bytes, str]:
		if isinstance(output, bytes):
			return output, "image/png"

		if isinstance(output, list) and output:
			return self._extract_output(output[0])

		if isinstance(output, dict):
			if output.get("bytes"):
				return base64.b64decode(output["bytes"]), output.get("mime_type", "image/png")
			if output.get("base64"):
				return base64.b64decode(output["base64"]), output.get("mime_type", "image/png")
			if output.get("url"):
				return self._download(output["url"]), output.get("mime_type", "image/png")

		if isinstance(output, str):
			if output.startswith("http://") or output.startswith("https://"):
				return self._download(output), "image/png"
			if output.startswith("data:image") and "," in output:
				header, encoded = output.split(",", 1)
				mime_type = header.split(";")[0].replace("data:", "")
				return base64.b64decode(encoded), mime_type

		raise RuntimeError("Unsupported Bytez output format")

	def generate_image(self, prompt: str) -> tuple[bytes, str]:
		if Bytez is None:
			raise RuntimeError("bytez package is not installed")
		if not self.settings.bytez_api_key:
			raise RuntimeError("BYTEZ_API_KEY is not configured")

		sdk = Bytez(self.settings.bytez_api_key)
		model = sdk.model(self.settings.bytez_model)
		results = model.run(prompt)

		if getattr(results, "error", None):
			raise RuntimeError(str(results.error))

		output = getattr(results, "output", None)
		if output is None:
			raise RuntimeError("Bytez returned no output")

		return self._extract_output(output)


def get_bytez_service() -> BytezService:
	return BytezService()

