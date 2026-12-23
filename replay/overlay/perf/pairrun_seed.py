# The data of the app's own browser tests (src-ui/e2e/backend.py), in this folder's database.
import os
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(root / "src"), str(root / "src-ui" / "e2e")]
os.environ["PAPERLESS_MEDIA_ROOT"] = str(root / "media")

import django  # noqa: E402

django.setup()

from backend import seed_database  # noqa: E402
from django.conf import settings  # noqa: E402

settings.CELERY_TASK_ALWAYS_EAGER = True
settings.CELERY_TASK_EAGER_PROPAGATES = True
seed_database()
