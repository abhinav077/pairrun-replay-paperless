"""The app's own settings, plus the line of the view for pairrun."""

from paperless.settings import *  # noqa: F403
from paperless.settings import MIDDLEWARE as APP_MIDDLEWARE

MIDDLEWARE = [*APP_MIDDLEWARE, "paperless.tracing.ViewLineMiddleware"]
