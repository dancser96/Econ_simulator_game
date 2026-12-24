/** Plays a whole term of Toyland on the control board, in a real browser. */
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { App } from '../../App.tsx';
import { DESIGN } from './index.ts';

test('a term is played on the control board, from a plan to the election', async () => {
  const screen = await render(<App scenario="toyland" design={DESIGN} />);
  await screen.getByRole('button', { name: 'New game' }).click();
  await expect.element(screen.getByText('Turn 1 of 16')).toBeVisible();

  // A step up is planned and priced, and the plan's tile lists it.
  await screen.getByRole('button', { name: 'Raise Cheese tax' }).click();
  await expect.element(screen.getByText('20% → 21%', { exact: true })).toBeVisible();
  await expect.element(screen.getByText('Plan: −2')).toBeVisible();
  const plan = screen.getByRole('heading', { name: /^Cheese tax ?: 20% → 21%$/ });
  await expect.element(plan).toBeVisible();

  // The policy's name opens its panel, and "Close" shuts it.
  await screen.getByRole('button', { name: 'Cheese tax', exact: true }).first().click();
  const panel = screen.getByRole('complementary', { name: 'Cheese tax' });
  await expect.element(panel).toBeVisible();
  await screen.getByRole('button', { name: 'Close' }).click();
  await expect.element(panel).not.toBeInTheDocument();

  // A piece of the budget names itself when it has the focus, and opens its policy.
  const piece = screen.getByRole('button', { name: /^Cheese tax: .+ a year, .+% of / });
  const line = screen.getByRole('paragraph').filter({ hasText: /^Cheese tax: .+ a year, .+% of / });
  await expect.element(line).not.toBeInTheDocument();
  (piece.element() as HTMLElement).focus();
  await expect.element(line).toBeVisible();
  await piece.click();
  await expect.element(panel).toBeVisible();
  await screen.getByRole('button', { name: 'Close' }).click();

  const nextTurn = screen.getByRole('button', { name: 'Next turn' });
  await nextTurn.click();
  await expect.element(screen.getByRole('heading', { name: /^This quarter: / })).toBeVisible();
  while (nextTurn.query() !== null) await nextTurn.click();
  await screen.getByRole('button', { name: 'Hold the election' }).click();
  await expect.element(screen.getByText(/^You (won|lost) the election\.$/)).toBeVisible();
  await expect.element(screen.getByText(/^Your share of the vote: \d+\.\d%$/)).toBeVisible();
});
