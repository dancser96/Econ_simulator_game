/** The detail panel over a real game of Toyland in which one policy was changed. */
import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { listBudgetLines } from '../sim/budget.ts';
import { explainChange } from '../sim/causes.ts';
import { advanceTurn, startGame } from '../sim/game.ts';
import { playRun } from '../sim/playRun.ts';
import { DetailPanel } from './DetailPanel.tsx';
import { formatChange, formatFigure } from './format.ts';
import { openScenario } from './scenarios.ts';
import type { Detail, Game } from './session.ts';

const data = openScenario('toyland');
const opening = advanceTurn(data, startGame(data, 1), [{ policy: 'bridge_repairs', to: 70 }]);
const state = advanceTurn(data, opening, []);
const start = state.history[0]!;
const latest = state.history[2]!;
const game: Game = { scenario: 'toyland', data, state, plannedPlaces: latest.places };

/** Finds a figure by its ID. */
function findVariable(id: string): number {
  return data.variables.findIndex((variable) => variable.id === id);
}

test('a figure shows its chart and its causes, and a cause opens its own panel', async () => {
  const harvest = findVariable('harvest');
  const repairs = data.policies.findIndex(({ id }) => id === 'bridge_repairs');
  const onShow = vi.fn<(detail: Detail | null) => void>();
  const detail: Detail = { kind: 'variable', index: harvest };
  const screen = await render(<DetailPanel game={game} detail={detail} onShow={onShow} />);

  await expect.element(screen.getByRole('img', { name: /^Harvest: / })).toBeVisible();
  const { parts } = explainChange(data, start, latest, harvest);
  const { amount } = parts.find(
    ({ source }) => source.kind === 'policy' && source.index === repairs,
  )!;
  const cause = screen.getByRole('listitem').filter({ hasText: 'Bridge repairs' }).last();
  await expect
    .element(cause.getByText(formatChange(amount, 'coins'), { exact: false }))
    .toBeVisible();

  await cause.getByRole('button').click();
  const opened: Detail = { kind: 'policy', index: repairs };
  expect(onShow).toHaveBeenCalledExactlyOnceWith(opened);
  await screen.rerender(<DetailPanel game={game} detail={opened} onShow={onShow} />);
  await expect.element(screen.getByRole('heading', { name: 'Bridge repairs' })).toBeVisible();
  await expect.element(screen.getByText('Costs now', { exact: false })).toBeVisible();
});

test('the balance shows the budget lines, with costs as minuses', async () => {
  const detail: Detail = { kind: 'variable', index: findVariable('balance') };
  const screen = await render(<DetailPanel game={game} detail={detail} onShow={() => {}} />);

  const { revenue, spending } = listBudgetLines(data, latest);
  const lines = screen.getByRole('listitem');
  // The interest bill is the one line that is in neither list.
  expect(lines.elements()).toHaveLength(revenue.length + spending.length + 1);
  const repairs = spending.find(
    ({ policy }) => policy !== null && data.policies[policy]!.id === 'bridge_repairs',
  )!;
  const line = lines.filter({ hasText: 'Bridge repairs' });
  await expect
    .element(line.getByText(formatFigure(-repairs.amount, 'coins'), { exact: false }))
    .toBeVisible();
});

/** Hungary after two quarters in which the player did nothing. */
function playHungary(): Game {
  const hungary = openScenario('hungary');
  const played = playRun(hungary, 1, [], 2);
  const { places } = played.history[2]!;
  return { scenario: 'hungary', data: hungary, state: played, plannedPlaces: places };
}

test("a figure with a range has its chart labelled with the window's ends", async () => {
  const hungaryGame = playHungary();
  const { data: hungary, state: played } = hungaryGame;
  const index = hungary.variables.findIndex(({ id }) => id === 'unemployment');
  const detail: Detail = { kind: 'variable', index };
  const screen = await render(<DetailPanel game={hungaryGame} detail={detail} onShow={() => {}} />);

  const values = played.history.map((record) => record.values[index]!);
  const middle = (Math.min(...values) + Math.max(...values)) / 2;
  // A fifth of the range of 1 to 13, around the middle of a series that barely moves.
  const [top, bottom] = [...screen.container.querySelectorAll('svg text')];
  expect(top!.textContent).toBe(formatFigure(middle + 1.2, '%'));
  expect(bottom!.textContent).toBe(formatFigure(middle - 1.2, '%'));
});

test('the debt shows what the deficit added and what rising prices took off', async () => {
  const hungaryGame = playHungary();
  const { debt } = hungaryGame.data.budget;
  const { history } = hungaryGame.state;
  const detail: Detail = { kind: 'variable', index: debt };
  const screen = await render(<DetailPanel game={hungaryGame} detail={detail} onShow={() => {}} />);

  await expect.element(screen.getByText(/^The deficit added /)).toBeVisible();
  await expect.element(screen.getByText(/^Rising prices took .* off$/)).toBeVisible();
  const [added, takenOff] = screen
    .getByRole('listitem')
    .elements()
    .map((line) => Number(/[\d,.]+/.exec(line.textContent)![0].replace(',', '')));
  const change = history[2]!.values[debt]! - history[1]!.values[debt]!;
  // Both amounts have the decimal that the change is shown with, so only rounding is left.
  expect(Math.abs(added! - takenOff! - change)).toBeLessThanOrEqual(0.15);

  // Toyland's debt is not worn away, so only the deficit moves it.
  const toylandDebt: Detail = { kind: 'variable', index: data.budget.debt };
  await screen.rerender(<DetailPanel game={game} detail={toylandDebt} onShow={() => {}} />);
  await expect.element(screen.getByText(/^The (deficit added|surplus took) /)).toBeVisible();
  expect(screen.getByText(/ prices (took|added) /).query()).toBeNull();
});

test('the debt says when a surplus takes off it and falling prices add to it', async () => {
  const hungaryGame = playHungary();
  const { balance, debt, debtErodedBy } = hungaryGame.data.budget;
  const { history } = hungaryGame.state;
  // A year's surplus of 400 and prices falling by 2%, which Hungary does not reach by itself.
  const values = history[2]!.values.with(balance, 400).with(debtErodedBy!, -2);
  const added = (0.02 * history[1]!.values[debt]!) / 4;
  values[debt] = history[1]!.values[debt]! - 100 + added;
  const state = {
    ...hungaryGame.state,
    history: history.with(2, { ...history[2]!, values }),
  };
  const detail: Detail = { kind: 'variable', index: debt };
  const screen = await render(
    <DetailPanel game={{ ...hungaryGame, state }} detail={detail} onShow={() => {}} />,
  );

  await expect.element(screen.getByText(/^The surplus took 100\.0 .* off$/)).toBeVisible();
  const { unit } = hungaryGame.data.variables[debt]!;
  await expect
    .element(screen.getByText(`Falling prices added ${formatFigure(added, unit)}`))
    .toBeVisible();
});

test("a policy's panel says what one step up pushes, and one step down at the top", async () => {
  const tax = data.policies.findIndex(({ id }) => id === 'cheese_tax');
  const detail: Detail = { kind: 'policy', index: tax };
  const screen = await render(<DetailPanel game={game} detail={detail} onShow={() => {}} />);
  await expect
    .element(screen.getByRole('heading', { name: 'One step up would push:' }))
    .toBeVisible();
  await expect
    .element(screen.getByRole('listitem').filter({ hasText: 'Cheese sales: down' }))
    .toBeVisible();

  const top = data.policies[tax]!.positions.length - 1;
  const places = latest.places.with(tax, top);
  const atTop = { ...state, history: [...state.history.slice(0, -1), { ...latest, places }] };
  await screen.rerender(
    <DetailPanel game={{ ...game, state: atTop }} detail={detail} onShow={() => {}} />,
  );
  await expect
    .element(screen.getByRole('heading', { name: 'One step down would push:' }))
    .toBeVisible();
  await expect
    .element(screen.getByRole('listitem').filter({ hasText: 'Cheese sales: up' }))
    .toBeVisible();
});

test('a situation and an outside driver among the causes open their own panels', async () => {
  // The hailstorm path starts the long drizzle, which then lowers the harvest.
  let seed = 1;
  while (data.paths[startGame(data, seed).path]!.id !== 'hailstorm') seed++;
  const run = playRun(data, seed, [], data.termTurns);
  const drizzle = data.situations.findIndex(({ id }) => id === 'long_drizzle');
  const last = run.history.findLastIndex(({ situationsOn }) => situationsOn[drizzle]);
  const storm: Game = {
    ...game,
    state: { ...run, history: run.history.slice(0, last + 1) },
  };
  const onShow = vi.fn<(detail: Detail | null) => void>();
  const harvest: Detail = { kind: 'variable', index: findVariable('harvest') };
  const screen = await render(<DetailPanel game={storm} detail={harvest} onShow={onShow} />);

  await screen.getByRole('button', { name: 'Weather abroad' }).first().click();
  const weather: Detail = { kind: 'variable', index: findVariable('weather_abroad') };
  expect(onShow).toHaveBeenLastCalledWith(weather);
  await screen.getByRole('button', { name: 'Long drizzle' }).first().click();
  const opened: Detail = { kind: 'situation', index: drizzle };
  expect(onShow).toHaveBeenLastCalledWith(opened);

  await screen.rerender(<DetailPanel game={storm} detail={opened} onShow={onShow} />);
  await expect.element(screen.getByRole('heading', { name: 'Long drizzle' })).toBeVisible();
  await expect.element(screen.getByText('On now')).toBeVisible();
  await expect.element(screen.getByText(data.situations[drizzle]!.description!)).toBeVisible();
  // Word for word: this kind starts below a level and ends above another, the mirror of a crisis.
  await expect
    .element(screen.getByText('Long drizzle starts when', { exact: false }))
    .toHaveTextContent(
      'Long drizzle starts when Weather change over a year falls below 0.0% and ends when it rises back above 1.0%.',
    );
  await screen.getByRole('link', { name: 'Weather change over a year' }).click();
  expect(onShow).toHaveBeenLastCalledWith({
    kind: 'variable',
    index: findVariable('weather_growth'),
  });

  // The same panel before the drizzle has begun.
  const before: Game = { ...game, state: { ...run, history: run.history.slice(0, 1) } };
  await screen.rerender(<DetailPanel game={before} detail={opened} onShow={onShow} />);
  await expect.element(screen.getByText('Off now')).toBeVisible();

  await screen.rerender(<DetailPanel game={storm} detail={weather} onShow={onShow} />);
  await expect.element(screen.getByText('Set from outside. No policy moves it.')).toBeVisible();
});
