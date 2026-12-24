/** Chooses a game's path: the engine draws it from the seed, so a path is picked by its seed. */
import type { GameData } from '../sim/model.ts';
import { playRun } from '../sim/playRun.ts';

/** Finds the first seed that draws a path; throws when no seed from 1 to 1000 does. */
export function findSeed(data: GameData, pathId: string): number {
  if (!data.paths.some((path) => path.id === pathId)) throw new Error(`Unknown path "${pathId}"`);
  for (let seed = 1; seed <= 1000; seed++) {
    if (data.paths[playRun(data, seed, [], 0).path]!.id === pathId) return seed;
  }
  throw new Error(`No seed from 1 to 1000 draws the path "${pathId}"`);
}
