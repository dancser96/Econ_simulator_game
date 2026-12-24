"""Tests for building plans and for the named strategies; they start the real runner."""

import unittest

import numpy as np
from named_strategies import build_named
from plans import draw_plan, drop_policy, list_fast_moves, list_moves, list_one_moves
from runner_calls import load_facts, play_plans


class PlansTest(unittest.TestCase):
    """Building plans on Toyland."""

    @classmethod
    def setUpClass(cls) -> None:
        """Ask for Toyland's facts once."""
        cls.facts = load_facts("toyland")

    def test_every_single_move_is_listed_in_every_turn(self) -> None:
        """The count is the number of levels other than the start, times the turns."""
        # data/toyland/policies.yaml: cheese_tax 10..30 step 1 (20 other levels), bridge_repairs
        # 20..100 step 5 (16), festival_days 3 choices (2), nap_time 0..60 step 5 (12): 50.
        plans = list_one_moves(self.facts)
        self.assertEqual(len(plans), 50 * self.facts.turns)
        level = list_moves(self.facts, "cheese_tax")[0]
        plan = plans[f"cheese_tax-{level}-turn3"]
        self.assertEqual(plan[2], [{"policy": "cheese_tax", "to": level}])
        self.assertEqual(sum(len(changes) for changes in plan), 1)

    def test_fast_moves_ask_for_the_same_moves_in_every_turn(self) -> None:
        """One policy alone, and every pair of two policies in both orders."""
        plans = list_fast_moves(self.facts)
        # 50 moves alone, and 50 * 50 pairs less those of one policy (20², 16², 2², 12²): 1,696.
        self.assertEqual(len(plans), 50 + 1696)
        tax = list_moves(self.facts, "cheese_tax")[0]
        nap = list_moves(self.facts, "nap_time")[0]
        asked = [
            {"policy": "nap_time", "to": nap, "partly": True},
            {"policy": "cheese_tax", "to": tax, "partly": True},
        ]
        plan = plans[f"nap_time-{nap}-then-cheese_tax-{tax}"]
        self.assertEqual(plan, [asked] * self.facts.turns)

    def test_a_drawn_plan_leaves_the_frozen_policy_alone(self) -> None:
        """No frozen policy, no policy twice in a turn, and the same seed gives the same plan."""
        plan = draw_plan(self.facts, np.random.default_rng(1), frozen="cheese_tax")
        for changes in plan:
            policies = [change["policy"] for change in changes]
            self.assertNotIn("cheese_tax", policies)
            self.assertEqual(len(policies), len(set(policies)))
        self.assertEqual(plan, draw_plan(self.facts, np.random.default_rng(1), "cheese_tax"))

    def test_a_dropped_policy_is_gone_from_every_turn(self) -> None:
        """Dropping a policy removes its changes and leaves the input as it was."""
        plan = draw_plan(self.facts, np.random.default_rng(1), frozen=None)
        before = [list(changes) for changes in plan]
        dropped = drop_policy(plan, "cheese_tax")
        self.assertTrue(any(c["policy"] == "cheese_tax" for changes in plan for c in changes))
        self.assertFalse(any(c["policy"] == "cheese_tax" for changes in dropped for c in changes))
        self.assertEqual(plan, before)


class NamedStrategiesTest(unittest.TestCase):
    """The eight named strategies on Hungary."""

    @classmethod
    def setUpClass(cls) -> None:
        """Ask for Hungary's facts once."""
        cls.facts = load_facts("hungary")
        cls.named = build_named(cls.facts.turns)

    def test_every_level_asked_for_is_one_hungary_allows(self) -> None:
        """There are eight plans of a full term, and no level is off a policy's steps."""
        self.assertEqual(len(self.named), 8)
        for plan in self.named.values():
            self.assertEqual(len(plan), 16)
            for changes in plan:
                for change in changes:
                    self.assertIn(change["to"], self.facts.levels[change["policy"]])

    def test_the_late_gifts_are_asked_for_in_the_last_four_turns_only(self) -> None:
        """Turns 1 to 12 are empty; turns 13 to 16 ask for the three gifts of the E54 table."""
        gifts = [
            {"policy": "pensions", "to": "fourteenth_month", "partly": True},
            {"policy": "health", "to": 4445, "partly": True},
            {"policy": "family_benefits", "to": 2384, "partly": True},
        ]
        self.assertEqual(self.named["gifts_late"], [[]] * 12 + [gifts] * 4)

    def test_all_of_them_play_on_the_steady_path(self) -> None:
        """The runner accepts each plan and returns a row for it."""
        results = play_plans("hungary", self.named, ["steady"])
        self.assertEqual(list(results["id"]), list(self.named))
