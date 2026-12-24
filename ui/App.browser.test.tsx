/** Plays a whole term of Toyland in a real browser. */
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { App } from './App.tsx';

test('a term is played from a new game to the election, and a new one starts', async () => {
  const screen = await render(<App scenario="toyland" />);
  const newGame = screen.getByRole('button', { name: 'New game' });
  const nextTurn = screen.getByRole('button', { name: 'Next turn' });

  // The footer credits what the country's own file says.
  // Each line is a paragraph of its own: the exact text of one element.
  for (const line of ['Every figure here is made up.', 'Toyland is a test country.']) {
    await expect.element(screen.getByText(line, { exact: true })).toBeVisible();
    expect(screen.getByText(line, { exact: true }).element().tagName).toBe('P');
  }
  expect(screen.getByText('HCSO', { exact: false }).query()).toBeNull();

  await newGame.click();
  await expect.element(screen.getByText('Turn 1 of 16')).toBeVisible();

  // One step up is planned, not yet in force, and has a price.
  const raise = screen.getByRole('button', { name: 'Raise Cheese tax' });
  await raise.click();
  await expect.element(screen.getByText('20% → 21%')).toBeVisible();
  await expect.element(screen.getByText('Plan: −2')).toBeVisible();

  // The starting capital of 4 pays for two points and not for a third, far below the top of 30%.
  await raise.click();
  await expect.element(screen.getByText('20% → 22%')).toBeVisible();
  await expect.element(raise).toBeDisabled();
  const slider = screen.getByRole('slider', { name: 'Cheese tax' }).element() as HTMLInputElement;
  expect([slider.value, slider.max]).toEqual(['12', '20']);

  // The slider itself plans too, and the reach stops it.
  const range = screen.getByRole('slider', { name: 'Cheese tax' });
  const setting = slider.closest('div')!.querySelector('p')!;
  await range.fill('11');
  await expect.element(setting).toHaveTextContent('20% → 21%');
  await range.fill('20');
  await expect.element(setting).toHaveTextContent('20% → 22%');
  expect(slider.value).toBe('12');

  // One turn at a time: the plan is played and emptied, and the term goes on.
  await nextTurn.click();
  await expect.element(screen.getByText('Turn 2 of 16')).toBeVisible();
  expect(setting.textContent).toBe('22%');

  while (nextTurn.query() !== null) await nextTurn.click();
  // The last turn's button says what it does.
  await expect.element(screen.getByText('Turn 16 of 16')).toBeVisible();
  await screen.getByRole('button', { name: 'Hold the election' }).click();
  await expect.element(screen.getByText(/^You (won|lost) the election\.$/)).toBeVisible();
  await expect.element(screen.getByText(/^Your share of the vote: \d+\.\d%$/)).toBeVisible();

  await newGame.click();
  await expect.element(screen.getByText('Turn 1 of 16')).toBeVisible();
});

test("Hungary's footer links to the statistical office, as it asks", async () => {
  const screen = await render(<App scenario="hungary" />);
  await expect
    .element(screen.getByRole('link', { name: 'Source: HCSO / ksh.hu' }))
    .toHaveAttribute('href', 'https://www.ksh.hu');
});
