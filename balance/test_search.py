"""Tests for the search: a very short one on Toyland, with the real runner and real processes."""

import dataclasses
import unittest
from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor

import pandas as pd
from climbing import NOTHING_FROZEN, ClimbJob, climb
from restricted_play import measure_losses, run_restricted_play
from run_sizes import RunSize
from runner_calls import load_facts, play_plans, read_changes

TINY = RunSize(random_plans=0, climbs_per_job=4, free_jobs=1, steps=2, tries=10)


class ClimbTest(unittest.TestCase):
    """One climb."""

    def test_a_climb_from_the_empty_plan_ends_higher(self) -> None:
        """Random starts already beat doing nothing, so only this test sees a climb that stays."""
        empty = [[] for _ in range(load_facts("toyland").turns)]
        start = play_plans("toyland", {"nothing": empty}, ["calm"])["vote_share"].iloc[0]
        job = ClimbJob("toyland", "calm", None, [empty], steps=2, tries=10, seed=1)
        self.assertGreater(climb(job)["vote_share"].iloc[0], start)


class SearchTest(unittest.TestCase):
    """The whole search, from random plans to the losses."""

    @classmethod
    def setUpClass(cls) -> None:
        """Run the search once on two of Toyland's paths, on real processes."""
        facts = load_facts("toyland")
        two_paths = dict(list(facts.path_chances.items())[:2])
        cls.facts = dataclasses.replace(facts, path_chances=two_paths)
        with ProcessPoolExecutor(max_workers=4) as pool:
            cls.climbs = run_restricted_play(pool, cls.facts, TINY, seed=1)

    def test_the_best_plan_is_never_worse_than_doing_nothing(self) -> None:
        """On every path, the best vote found is at least the vote of the empty plan."""
        nothing = {"nothing": [[] for _ in range(self.facts.turns)]}
        paths = list(self.facts.path_chances)
        idle = play_plans("toyland", nothing, paths).set_index("path")["vote_share"]
        best = self.climbs.groupby("path")["vote_share"].max()
        for path in paths:
            self.assertGreaterEqual(best[path], idle[path])

    def test_a_frozen_policy_has_no_change_in_any_plan(self) -> None:
        """Every policy was frozen on every path, and its climbs never touch it."""
        frozen = self.climbs[self.climbs["frozen"] != NOTHING_FROZEN]
        self.assertEqual(set(frozen["frozen"]), set(self.facts.levels))
        for policy, cell in zip(frozen["frozen"], frozen["changes"], strict=True):
            plan = read_changes(cell, self.facts.turns)
            self.assertNotIn(policy, [change["policy"] for changes in plan for change in changes])

    def test_no_loss_is_below_zero(self) -> None:
        """There is one loss per path and policy, and each has a spread."""
        losses = measure_losses(self.climbs)
        self.assertEqual(len(losses), len(self.facts.path_chances) * len(self.facts.levels))
        self.assertTrue((losses["loss"] >= 0).all())
        self.assertTrue(losses["spread"].notna().all())

    def test_the_same_seed_gives_the_same_table(self) -> None:
        """Also with another number of workers, here threads."""
        with ThreadPoolExecutor(max_workers=6) as pool:
            again = run_restricted_play(pool, self.facts, TINY, seed=1)
        pd.testing.assert_frame_equal(again, self.climbs)


class MeasureLossesTest(unittest.TestCase):
    """The losses of a climbs table written by hand."""

    def test_the_spread_is_of_random_starts_and_a_loss_must_exceed_it(self) -> None:
        """Three frozen policies: a loss inside the spread, no loss at all, a loss beyond it."""
        rows = [
            ("nothing", 0.60, "random"),
            ("inside", 0.58, "best free"),
            ("inside", 0.50, "random"),
            ("inside", 0.54, "random"),
            ("none", 0.60, "random"),
            ("none", 0.60, "random"),
            ("beyond", 0.41, "best free"),
            ("beyond", 0.40, "random"),
            ("beyond", 0.41, "random"),
        ]
        climbs = pd.DataFrame(rows, columns=["frozen", "vote_share", "start"]).assign(path="p")
        losses = measure_losses(climbs).set_index("frozen")
        self.assertAlmostEqual(losses.loc["inside", "loss"], 0.02)
        # Of 0.50 and 0.54 only: with the climb from the best free plan it would be 0.04.
        self.assertAlmostEqual(losses.loc["inside", "spread"], 0.0283, places=4)
        self.assertEqual(
            losses["above_spread"].to_dict(), {"inside": False, "none": False, "beyond": True}
        )
