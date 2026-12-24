"""How much the two sizes of a balance run play, and on how many processes."""

import os
from dataclasses import dataclass


@dataclass(frozen=True)
class RunSize:
    """How much a run plays."""

    random_plans: int
    climbs_per_job: int  # a frozen policy gets one job per path
    free_jobs: int  # jobs per path with no policy frozen
    steps: int
    tries: int  # changed plans per climb and step


SIZES = {"quick": RunSize(500, 4, 3, 20, 200), "full": RunSize(2000, 8, 3, 100, 200)}
WORKERS = os.cpu_count()
