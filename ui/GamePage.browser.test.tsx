/** The pieces of the game page, over a game of Toyland in a real browser. */
import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { App } from './App.tsx';
import { openScenario } from './scenarios.ts';

const data = openScenario('toyland');

test('a plan is previewed, a turn shows what moved, and figures open a panel', async () => {
  const screen = await render(<App scenario="toyland" />);
  await screen.getByRole('button', { name: 'New game' }).click();
  const policy = data.policies[0]!.name;
  const plan = screen.getByRole('heading', { name: new RegExp(`^${policy} ?: `) });
  expect(plan.query()).toBeNull();
  await screen.getByRole('button', { name: `Raise ${policy}` }).click();
  await expect.element(plan).toBeVisible();

  await screen.getByRole('button', { name: 'Next turn' }).click();
  await expect.element(screen.getByRole('heading', { name: /^This quarter: / })).toBeVisible();
  await expect.element(screen.getByText(/^[▲▼]$/).first()).toBeVisible();

  // A name in the "This quarter" box opens that figure's panel.
  const box = screen.getByRole('heading', { name: /^This quarter: / }).element();
  const moved = page.elementLocator(box.closest('section')!).getByRole('button').first();
  const movedName = moved.element().textContent;
  await moved.click();
  await expect
    .element(screen.getByRole('heading', { level: 2, name: movedName, exact: true }))
    .toBeVisible();
  await screen.getByRole('button', { name: 'Close' }).click();

  const key = data.variables.find((variable) => variable.key)!.name;
  // The same name can also be a button in the box; either one opens the figure's panel.
  await screen.getByRole('button', { name: key, exact: true }).first().click();
  const panel = screen.getByRole('heading', { level: 2, name: key, exact: true });
  await expect.element(panel).toBeVisible();
  await screen.getByRole('button', { name: 'Close' }).click();
  await expect.element(panel).not.toBeInTheDocument();

  const other = data.variables.find((variable) => variable.theme !== null && !variable.key)!.name;
  const hidden = screen.getByRole('button', { name: other, exact: true });
  await screen.getByText('More figures').click();
  await expect.element(hidden.first()).toBeVisible();
});

test("a wide screen names the country in the strip, and a phone's does not", async () => {
  const { innerWidth, innerHeight } = window;
  const screen = await render(<App scenario="toyland" />);
  await screen.getByRole('button', { name: 'New game' }).click();
  const name = screen.getByRole('banner').getByText(data.name, { exact: true });

  await page.viewport(1280, 800);
  await expect.element(name).toBeVisible();
  await page.viewport(390, 800);
  await expect.element(name).not.toBeVisible();
  await page.viewport(innerWidth, innerHeight);
});
