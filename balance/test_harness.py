"""Tests for the harness: they start the real runner on Toyland."""

import unittest
from concurrent.futures import ThreadPoolExecutor

import pandas as pd
from runner_calls import Plan, load_facts, play_many, play_plans, play_turns, read_changes

PATHS = ["hailstorm"]


class RunnerCallsTest(unittest.TestCase):
    """Calling the runner from Python."""

    @classmethod
    def setUpClass(cls) -> None:
        """Ask for the length of Toyland's term once."""
        cls.turns = load_facts("toyland").turns

    def plan_nothing(self) -> Plan:
        """Build the plan that changes nothing in any turn."""
        return [[] for _ in range(self.turns)]

    def plan_cheese_tax(self, level: int, turn: int) -> Plan:
        """Build a plan that sets the cheese tax in one turn."""
        plan = self.plan_nothing()
        plan[turn - 1].append({"policy": "cheese_tax", "to": level})
        return plan

    def test_doing_nothing_ends_in_the_same_vote_in_both_tables(self) -> None:
        """The last turn of the per-turn table holds the vote of the results."""
        plans = {"nothing": self.plan_nothing()}
        results = play_plans("toyland", plans, PATHS)
        turns = play_turns("toyland", plans, PATHS)
        self.assertEqual(len(turns), self.turns + 1)
        self.assertEqual(results["vote_share"].iloc[0], turns["vote_share"].iloc[-1])

    def test_a_changes_cell_reads_back_as_the_plan_that_was_played(self) -> None:
        """Replaying the plan read from a cell gives the same vote and the same cell."""
        plan = self.plan_cheese_tax(21, turn=2)
        first = play_plans("toyland", {"one": plan}, PATHS)
        read = read_changes(first["changes"].iloc[0], self.turns)
        self.assertEqual(read, plan)
        again = play_plans("toyland", {"one": read}, PATHS)
        pd.testing.assert_frame_equal(again, first)

    def test_a_pool_gives_the_same_table_as_one_start(self) -> None:
        """Splitting the plans over two workers changes neither rows nor their order."""
        plans = {f"tax{level}": self.plan_cheese_tax(level, turn=1) for level in range(18, 24)}
        paths = ["hailstorm", "calm"]
        with ThreadPoolExecutor(max_workers=2) as pool:
            split = play_many(pool, "toyland", plans, paths)
        pd.testing.assert_frame_equal(split, play_plans("toyland", plans, paths))
        # Both tables come from the same code, so also check the rows against the plans themselves.
        asked = [(name, path) for name in plans for path in paths]
        self.assertEqual(list(zip(split["id"], split["path"], strict=True)), asked)
        tax21 = split[split["id"] == "tax21"]
        self.assertTrue(tax21["changes"].str.startswith("1:cheese_tax:21:").all())
