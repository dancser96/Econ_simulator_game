/** Tests the preview's wording, and renders both boxes to text, without a browser. */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { startGame } from '../sim/game.ts';
import type { GameData } from '../sim/model.ts';
import { listPushes } from '../sim/plan.ts';
import { describePushes, PlanPreview } from './PlanPreview.tsx';
import { QuarterBox } from './QuarterBox.tsx';
import { openScenario } from './scenarios.ts';
import { START_SESSION, updateSession } from './session.ts';

/** The preview's lines for one move, each as it reads on the page. */
function describeLines(data: GameData, policy: number, from: number, to: number): string[] {
  return describePushes(data.turnsPerYear, listPushes(data, policy, from, to)).map(
    ({ target, text }) => `${data.variables[target]!.name}: ${text}`,
  );
}

/** Does nothing: rendering to text has no clicks. */
function onShow(): void {}

test.each(['toyland', 'hungary'])('every policy move in %s has a wording', (scenario) => {
  const data = openScenario(scenario);
  const lines = data.policies.flatMap(({ positions, startPosition }, policy) =>
    [0, positions.length - 1].flatMap((to) => describeLines(data, policy, startPosition, to)),
  );
  expect(lines.length).toBeGreaterThan(0);
  // Months must be whole numbers, so "\d+ months" may not follow a decimal point.
  const part =
    /(up|down), (at once|(partly at once, the rest )?(after \d+ months|builds up over \d+ months)(, builds up over \d+ months)?)/
      .source;
  const wording = new RegExp(`^.+: ${part}(; then (back|further) ${part})*$`);
  for (const line of lines) expect(line).toMatch(wording);
});

/** The preview's lines for moving a Hungarian policy one place up from the start. */
function linesOneUp(id: string): string[] {
  const data = openScenario('hungary');
  const policy = data.policies.findIndex((spec) => spec.id === id);
  const from = data.policies[policy]!.startPosition;
  return describeLines(data, policy, from, from + 1);
}

test('the pushes of one change on one variable share a line, in the order they start', () => {
  const inflation = linesOneUp('vat').filter((line) => line.startsWith('Inflation:'));
  expect(inflation).toEqual([
    expect.stringContaining('up, at once; then back down, after 12 months'),
  ]);
  // The file lists the delayed wage bill row first, so this also checks the order.
  expect(linesOneUp('public_works')).toContain(
    'Wage bill: down, builds up over 6 months; then further down, after 6 months, builds up over 12 months',
  );
});

test('the boxes are empty at first, and show the plan and then the quarter', () => {
  const data = openScenario('toyland');
  const state = startGame(data, 1);
  const opened = updateSession(START_SESSION, {
    type: 'openGame',
    scenario: 'toyland',
    data,
    state,
  });
  const game = opened.game!;
  expect(renderToStaticMarkup(createElement(PlanPreview, { game, onShow }))).toBe('');
  const { history } = state;
  expect(renderToStaticMarkup(createElement(QuarterBox, { data, history, onShow }))).toBe('');

  const policy = data.policies.findIndex(({ id }) => id === 'cheese_tax');
  const place = game.plannedPlaces[policy]! + 1;
  const planned = updateSession(opened, { type: 'planPolicy', policy, place });
  const preview = renderToStaticMarkup(createElement(PlanPreview, { game: planned.game!, onShow }));
  // The names are buttons, so the markup is dropped to read the lines.
  const read = preview.replace(/<[^>]+>/g, '');
  expect(read).toContain('Cheese tax: 20% → 21%');
  expect(read).toContain('Cheese sales: down, after 6 months, builds up over 6 months');
  // With one change the total would only repeat its lines.
  expect(preview).not.toContain('All changes');

  const played = updateSession(planned, { type: 'nextTurn' }).game!;
  const box = renderToStaticMarkup(
    createElement(QuarterBox, { data, history: played.state.history, onShow }),
  );
  expect(box).toContain('This quarter: Jan–Mar 2026');
});
