/** The figures and the voters' numbers two turns into a game of Toyland. */
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { playRun } from '../sim/playRun.ts';
import { formatChange, formatFigure } from './format.ts';
import { KeyFigures } from './KeyFigures.tsx';
import { openScenario } from './scenarios.ts';
import { VoterGroups } from './VoterGroups.tsx';

const data = openScenario('toyland');
const { history } = playRun(
  data,
  1,
  [[{ policy: 'cheese_tax', to: 19 }], [{ policy: 'cheese_tax', to: 18 }]],
  2,
);
const before = history.at(-2)!;
const latest = history.at(-1)!;

test('a key figure shows its value and its last change, and is listed only once', async () => {
  const index = data.variables.findIndex(({ id }) => id === 'harvest');
  const { name, unit } = data.variables[index]!;
  const change = latest.values[index]! - before.values[index]!;
  expect(formatChange(change, unit)).not.toBe('no change');
  const screen = await render(<KeyFigures data={data} history={history} onShow={() => {}} />);

  const term = [...screen.container.querySelectorAll('dt')].find((dt) => dt.textContent === name)!;
  const arrow = change > 0 ? '▲' : '▼';
  expect(term.nextElementSibling!.textContent).toBe(
    `${formatFigure(latest.values[index]!, unit)}${arrow} ${formatChange(change, unit)}`,
  );

  await screen.getByText('More figures').click();
  const listed = [...screen.container.querySelectorAll('details dt')].map((dt) => dt.textContent);
  expect(listed.length).toBeGreaterThan(0);
  for (const variable of data.variables.filter(({ key }) => key)) {
    expect(listed).not.toContain(variable.name);
  }
});

test('the change of the expected vote is in points', async () => {
  const change = formatChange(latest.voteShare - before.voteShare, 'share');
  expect(change).toMatch(/ pts$/);
  const screen = await render(<VoterGroups data={data} history={history} onShow={() => {}} />);

  const vote = screen.container.querySelector('p')!;
  expect(vote.textContent).toContain('Expected vote');
  expect(vote.textContent.endsWith(` ${change}`)).toBe(true);
});
