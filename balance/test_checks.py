"""Tests for the balance checks."""

import unittest

import pandas as pd
from checks import largest_moves, loop_strength, share_stuck
from runner_calls import Facts, load_facts, play_turns


def rows(*effects: tuple[str, str, float]) -> pd.DataFrame:
    """Build an effects table from (source, target, strength) rows."""
    return pd.DataFrame(effects, columns=["source", "target", "strength"])


def facts_with(**ranges: tuple[float | None, float | None]) -> Facts:
    """Build facts that hold only variables, each given as ID=(min, max)."""
    variables = pd.DataFrame.from_dict(ranges, orient="index", columns=["min", "max"])
    return Facts("made up", 0, {}, {}, {}, variables, pd.DataFrame())


class ShareStuckTest(unittest.TestCase):
    """The share of turns a variable spends at an end of its range."""

    def test_counts_rows_at_an_end_and_skips_variables_without_a_range(self) -> None:
        """Two of four rows at an end give 0.5; no range, no result."""
        turns = pd.DataFrame(
            {"stuck": [10.0, 5.0, 0.0, 5.0], "free": [1.0, 2.0, 3.0, 4.0], "open": [0.0] * 4}
        )
        facts = facts_with(stuck=(0, 10), free=(0, 10), open=(None, None))
        self.assertEqual(share_stuck(turns, facts).to_dict(), {"stuck": 0.5, "free": 0.0})


class LargestMovesTest(unittest.TestCase):
    """The largest move of a variable from its start."""

    def test_takes_the_larger_move_of_games_with_different_starts(self) -> None:
        """A move of 1 from 2 and one of 3 from 8 give 0.3 of a range of 10."""
        # The third turn tells the start apart from the turn before: 9 is 4 away from 5.
        turns = pd.DataFrame(
            {
                "id": ["a", "a", "a", "b", "b", "b"],
                "path": ["p"] * 6,
                "turn": [0, 1, 2, 0, 1, 2],
                "x": [2.0, 3.0, 3.0, 8.0, 5.0, 9.0],
            }
        )
        self.assertAlmostEqual(largest_moves(turns, facts_with(x=(0, 10)))["x"], 0.3)


class PlayedGameTest(unittest.TestCase):
    """Both checks on the table the runner really writes."""

    def test_toyland_gives_shares(self) -> None:
        """Doing nothing on Toyland gives results between 0 and 1."""
        facts = load_facts("toyland")
        plans = {"nothing": [[] for _ in range(facts.turns)]}
        turns = play_turns("toyland", plans, [next(iter(facts.path_chances))])
        for check in (share_stuck, largest_moves):
            result = check(turns, facts)
            self.assertFalse(result.empty)
            self.assertTrue(result.between(0, 1).all(), result)


class LoopStrengthTest(unittest.TestCase):
    """The strength of the loops among effect rows."""

    def test_two_halves_feeding_each_other_give_a_half(self) -> None:
        """A loop of 0.5 and 0.5 has strength 0.5."""
        self.assertAlmostEqual(loop_strength(rows(("a", "b", 0.5), ("b", "a", 0.5))), 0.5)

    def test_rows_between_the_same_pair_add_up(self) -> None:
        """Two rows of 1.0 one way and 0.5 back make a loop of 2.0 and 0.5: strength 1.0."""
        effects = rows(("a", "b", 1.0), ("a", "b", 1.0), ("b", "a", 0.5))
        self.assertAlmostEqual(loop_strength(effects), 1.0)

    def test_no_loop_gives_zero(self) -> None:
        """Rows that lead one way only have no strength."""
        self.assertEqual(loop_strength(rows(("a", "b", 2.0), ("b", "c", 0.5))), 0.0)
