/** Leaves a game of Toyland and comes back to it, and meets saves that do not work. */
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { App } from './App.tsx';
import { deleteSave, readSave } from './storage.ts';

beforeEach(deleteSave);
afterEach(() => {
  vi.restoreAllMocks();
  deleteSave();
});

test('a game goes on where it stood after the page is closed', async () => {
  const first = await render(<App scenario="toyland" />);
  await expect.element(first.getByRole('button', { name: 'New game' })).toBeVisible();
  expect(first.getByRole('button', { name: /^Continue/ }).query()).toBeNull();
  await first.getByRole('button', { name: 'New game' }).click();
  await first.getByRole('button', { name: 'Raise Cheese tax' }).click();
  expect(readSave()).toBeNull();
  await first.getByRole('button', { name: 'Next turn' }).click();
  await first.getByRole('button', { name: 'Next turn' }).click();
  await expect.element(first.getByText('Turn 3 of 16')).toBeVisible();
  const before = first.container.textContent;
  await first.unmount();

  // The address asks for Hungary; the save is Toyland's.
  const second = await render(<App scenario="hungary" />);
  await second.getByRole('button', { name: /^Continue/ }).click();
  await expect.element(second.getByText('Turn 3 of 16')).toBeVisible();
  // Every figure on the page, not only the turn.
  expect(second.container.textContent).toBe(before);
});

test.each([
  ['content that is not a save', 'not JSON'],
  ['an unknown scenario', '{"scenario":"atlantis","seed":1,"actions":[[]]}'],
  [
    'a change that no longer plays',
    '{"scenario":"toyland","seed":1,"actions":[[{"policy":"gone","to":1}]]}',
  ],
])('a save with %s is dropped, and a new game still starts', async (_, text) => {
  localStorage.setItem('econ-simulator-game:save', text);
  const screen = await render(<App scenario="toyland" />);
  await screen.getByRole('button', { name: /^Continue/ }).click();
  await expect.element(screen.getByText(/saved game no longer works/)).toBeVisible();
  await expect.element(screen.getByRole('button', { name: /^Continue/ })).not.toBeInTheDocument();
  expect(readSave()).toBeNull();
  await screen.getByRole('button', { name: 'New game' }).click();
  await expect.element(screen.getByText('Turn 1 of 16')).toBeVisible();
});

test('the game goes on, and says so, when the browser refuses to save', async () => {
  // A full store cannot be produced reliably, so the refusal is staged.
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('full', 'QuotaExceededError');
  });
  const screen = await render(<App scenario="toyland" />);
  await screen.getByRole('button', { name: 'New game' }).click();
  await screen.getByRole('button', { name: 'Next turn' }).click();
  await expect.element(screen.getByText('Turn 2 of 16')).toBeVisible();
  await expect.element(screen.getByText(/not being saved/)).toBeVisible();
});

test('a new game keeps the old save until a turn is played', async () => {
  const first = await render(<App scenario="toyland" />);
  await first.getByRole('button', { name: 'New game' }).click();
  await first.getByRole('button', { name: 'Next turn' }).click();
  await expect.element(first.getByText('Turn 2 of 16')).toBeVisible();
  const old = readSave();
  expect(old).not.toBeNull();
  await first.unmount();

  const second = await render(<App scenario="toyland" />);
  await second.getByRole('button', { name: 'New game' }).click();
  await expect.element(second.getByText('Turn 1 of 16')).toBeVisible();
  expect(readSave()).toEqual(old);
});
