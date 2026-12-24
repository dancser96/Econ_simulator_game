/** Plays a short game of Toyland in the board design. */
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { App } from '../../App.tsx';
// The page loads it in main.tsx; without it the spacing variables are undefined.
import '../../theme.css';
import { DESIGN } from './index.ts';

test('a term is played on the board, from a new game to the election', async () => {
  const screen = await render(<App scenario="toyland" design={DESIGN} />);
  const nextTurn = screen.getByRole('button', { name: 'Next turn' });

  await screen.getByRole('button', { name: 'New game' }).click();
  await expect.element(screen.getByText('Turn 1 of 16')).toBeVisible();

  await screen.getByRole('button', { name: 'Raise Cheese tax' }).click();
  await expect.element(screen.getByText('Plan: −2')).toBeVisible();
  await expect.element(screen.getByText('Costs 2 political capital')).toBeVisible();

  // The card and the plan's entry both open the policy; the card comes first.
  await screen.getByRole('button', { name: 'Cheese tax', exact: true }).first().click();
  const panel = screen.getByRole('complementary', { name: 'Cheese tax' });
  await expect.element(panel.getByText('One step up would push:')).toBeVisible();
  await panel.getByRole('button', { name: 'Close' }).click();
  expect(panel.query()).toBeNull();

  // A piece of the budget names itself in the line below the bars and opens its policy.
  const piece = screen.getByRole('button', { name: /^Cheese tax: .+ a year, .+% of / });
  const words = piece.element().getAttribute('aria-label')!;
  await piece.hover();
  await expect.element(screen.getByText(words, { exact: true })).toBeVisible();
  await piece.click();
  await panel.getByRole('button', { name: 'Close' }).click();

  await nextTurn.click();
  await expect.element(screen.getByText(/^This quarter: /)).toBeVisible();
  while (nextTurn.query() !== null) await nextTurn.click();
  await screen.getByRole('button', { name: 'Hold the election' }).click();
  await expect.element(screen.getByText(/^You (won|lost) the election\.$/)).toBeVisible();
  await expect.element(screen.getByText(/^Your share of the vote: \d+\.\d%$/)).toBeVisible();
});
