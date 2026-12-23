"""The app's own asgi.py, with tracing started first."""

from paperless.tracing import start_tracing

start_tracing()
from paperless.asgi import application  # noqa: E402, F401
