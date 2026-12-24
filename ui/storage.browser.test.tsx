/** Tests the save slot in a real browser's store. */
import { afterEach, beforeEach, expect, test } from 'vitest';
import { deleteSave, readSave, saveGame } from './storage.ts';

const KEY = 'econ-simulator-game:save';

beforeEach(() => localStorage.removeItem(KEY));
afterEach(() => localStorage.removeItem(KEY));

test('a game is saved, read back the same, and deleted', () => {
  expect(readSave()).toBeNull();
  const game = {
    scenario: 'toyland',
    seed: 7,
    actions: [[{ policy: 'cheese_tax', to: 20.5 }], [], [{ policy: 'pensions', to: 'thirteenth' }]],
  };
  expect(saveGame(game)).toBe(true);
  expect(readSave()).toEqual(game);
  deleteSave();
  expect(readSave()).toBeNull();
});

test.each(['not JSON', '{"scenario":"toyland","seed":7}'])('%s is not a save', (text) => {
  localStorage.setItem(KEY, text);
  expect(() => readSave()).toThrow();
});
