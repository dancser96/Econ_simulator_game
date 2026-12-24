/**
 * Plays one game from a list of the player's changes, so that the command, the tests and a saved
 * game that is replayed all run the same loop.
 */
import { advanceTurn, startGame } from './game.ts';
import type { GameData, GameState, PolicyChange } from './model.ts';

/**
 * Starts a game and plays `turns` turns. `actions[t - 1]` holds the changes made in turn t; a turn
 * beyond the end of the list has none.
 */
export function playRun(
  data: GameData,
  seed: number,
  actions: PolicyChange[][],
  turns: number,
): GameState {
  let state = startGame(data, seed);
  for (let turn = 0; turn < turns; turn++) {
    // Only a whole run knows which turn a refused change was in: the sim plays one turn at a time.
    try {
      state = advanceTurn(data, state, actions[turn] ?? []);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`Turn ${turn + 1}: ${message}`, { cause: error });
    }
  }
  return state;
}
