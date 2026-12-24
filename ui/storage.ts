/**
 * The one place where a game is saved. It uses the browser's own small store, and another store,
 * such as a local file, can take its place without a change elsewhere.
 */
import { z } from 'zod';
import type { PolicyChange } from '../sim/model.ts';

/** The prefix matters: all GitHub Pages sites of one account share one store. */
const SAVE_KEY = 'econ-simulator-game:save';

/** What a game needs to be played again from its start. */
export interface SavedGame {
  /** The scenario's folder name. */
  scenario: string;
  seed: number;
  /** `actions[t - 1]` is what the player did in turn t. */
  actions: PolicyChange[][];
}

const changeSchema = z.strictObject({
  policy: z.string(),
  to: z.union([z.number(), z.string()]),
});

const saveSchema = z.strictObject({
  scenario: z.string(),
  seed: z.int(),
  actions: z.array(z.array(changeSchema)),
});

/** Saves the game over the previous save; returns false when the browser refuses. */
export function saveGame(game: SavedGame): boolean {
  const text = JSON.stringify(game);
  try {
    localStorage.setItem(SAVE_KEY, text);
    return true;
  } catch {
    // The store is full, or the browser blocks it.
    return false;
  }
}

/** Reads the save; null when there is none. Throws when its content is not a save. */
export function readSave(): SavedGame | null {
  let text: string | null;
  try {
    text = localStorage.getItem(SAVE_KEY);
  } catch {
    // A browser that blocks the store throws on any use of it, and then nothing was saved either.
    return null;
  }
  return text === null ? null : saveSchema.parse(JSON.parse(text));
}

/** Deletes the save. */
export function deleteSave(): void {
  localStorage.removeItem(SAVE_KEY);
}
