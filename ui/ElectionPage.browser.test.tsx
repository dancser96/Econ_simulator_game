/** The election page over two finished games of Toyland, one won and one lost. */
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { hasWon } from '../sim/election.ts';
import type { PolicyChange } from '../sim/model.ts';
import { playRun } from '../sim/playRun.ts';
import { ElectionPage } from './ElectionPage.tsx';
import { formatChange, formatFigure } from './format.ts';
import { openScenario } from './scenarios.ts';
import type { Game } from './session.ts';

const data = openScenario('toyland');
/** One step off the cheese tax every turn, down to its lowest: enough to win. */
const cheaperCheese = Array.from({ length: data.termTurns }, (_, turn): PolicyChange[] => [
  { policy: 'cheese_tax', to: Math.max(10, 19 - turn) },
]);

/** Plays a whole term of seed 1. */
function finishGame(actions: PolicyChange[][]): Game {
  const state = playRun(data, 1, actions, data.termTurns);
  return { scenario: 'toyland', data, state, plannedPlaces: state.history.at(-1)!.places };
}

test.each([
  ['won', cheaperCheese, true, 'You won the election.', 'You lost the election.'],
  ['lost', [], false, 'You lost the election.', 'You won the election.'],
])('a game that is %s says so', async (_, actions, won, said, unsaid) => {
  const game = finishGame(actions);
  expect(hasWon(game.state.history.at(-1)!.voteShare)).toBe(won);
  const screen = await render(<ElectionPage game={game} onNewGame={() => {}} />);

  await expect.element(screen.getByText(said)).toBeVisible();
  expect(screen.getByText(unsaid).query()).toBeNull();
});

test('a figure shows its value at the start and the end, and the change', async () => {
  const game = finishGame(cheaperCheese);
  const index = data.variables.findIndex(({ id }) => id === 'harvest');
  const { name, unit } = data.variables[index]!;
  const start = game.state.history[0]!.values[index]!;
  const end = game.state.history.at(-1)!.values[index]!;
  // A figure that stood still could not tell the columns apart.
  expect(formatFigure(end, unit)).not.toBe(formatFigure(start, unit));
  const screen = await render(<ElectionPage game={game} onNewGame={() => {}} />);

  const header = screen.getByRole('rowheader', { name, exact: true }).element();
  const cells = [...header.parentElement!.querySelectorAll('td')];
  const arrow = end > start ? '▲' : '▼';
  expect(cells.map((cell) => cell.textContent)).toEqual([
    formatFigure(start, unit),
    formatFigure(end, unit),
    `${arrow} ${formatChange(end - start, unit)}`,
  ]);
});
