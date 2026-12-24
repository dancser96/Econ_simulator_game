/** Tests the reducer by playing Toyland, without a page. */
import { expect, test } from 'vitest';
import { startGame } from '../sim/game.ts';
import { findReach, planCost } from '../sim/plan.ts';
import { openScenario } from './scenarios.ts';
import { findPolicyReach, START_SESSION, updateSession } from './session.ts';
import type { Game, Session, SessionAction } from './session.ts';

const data = openScenario('toyland');
const state = startGame(data, 1);
const { places: startPlaces, capital: startCapital } = state.history[0]!;
const opened = updateSession(START_SESSION, {
  type: 'openGame',
  scenario: 'toyland',
  data,
  state,
});

const cheeseTax = data.policies.findIndex(({ id }) => id === 'cheese_tax');
const bridgeRepairs = data.policies.findIndex(({ id }) => id === 'bridge_repairs');
/** Beyond the end of every policy's list. */
const FAR = 1000;

/** The game after some actions. */
function play(session: Session, ...actions: SessionAction[]): Game {
  return actions.reduce(updateSession, session).game!;
}

/** The action that plans a place for a policy. */
function plan(policy: number, place: number): SessionAction {
  return { type: 'planPolicy', policy, place };
}

test('a plan stops at the reach, in both directions', () => {
  const { lowest, highest } = findReach(
    data.policies[cheeseTax]!,
    startPlaces[cheeseTax]!,
    startCapital,
  );
  expect(play(opened, plan(cheeseTax, FAR)).plannedPlaces[cheeseTax]).toBe(highest);
  expect(play(opened, plan(cheeseTax, 0)).plannedPlaces[cheeseTax]).toBe(lowest);
});

test('one planned change shrinks the reach of another, and undoing it gives the reach back', () => {
  const start = startPlaces[cheeseTax]!;
  const repairs = plan(bridgeRepairs, FAR);
  const alone = play(opened, repairs).plannedPlaces[bridgeRepairs]!;
  const second = play(opened, plan(cheeseTax, start + 1), repairs).plannedPlaces[bridgeRepairs]!;
  expect(second).toBeLessThan(alone);

  const undone = play(opened, plan(cheeseTax, start + 1), plan(cheeseTax, start));
  expect(undone.plannedPlaces).toEqual(startPlaces);
  const again = play(opened, plan(cheeseTax, start + 1), plan(cheeseTax, start), repairs);
  expect(again.plannedPlaces[bridgeRepairs]).toBe(alone);
});

test('the reach the page shows is the one a plan is cut off at', () => {
  const planned = play(opened, plan(cheeseTax, startPlaces[cheeseTax]! + 1));
  const { lowest, highest } = findPolicyReach(planned, bridgeRepairs);
  const both = { game: planned, detail: null };
  expect(play(both, plan(bridgeRepairs, FAR)).plannedPlaces[bridgeRepairs]).toBe(highest);
  expect(play(both, plan(bridgeRepairs, 0)).plannedPlaces[bridgeRepairs]).toBe(lowest);
});

test('a plan with every policy at its edge is played and charged what it said', () => {
  // A few quiet turns first, so that there is capital for more than one change.
  const saved = [1, 2, 3].reduce((session) => updateSession(session, { type: 'nextTurn' }), opened);
  const before = saved.game!.state.history.at(-1)!;
  const toTheEdge = data.policies.map((_, policy) => plan(policy, FAR));
  const planned = play(saved, ...toTheEdge);
  const cost = planCost(data, before.places, planned.plannedPlaces);
  expect(cost).toBeGreaterThan(0);
  expect(cost).toBeLessThanOrEqual(before.capital);

  const played = play(saved, ...toTheEdge, { type: 'nextTurn' });
  const after = played.state.history.at(-1)!;
  expect(after.places).toEqual(planned.plannedPlaces);
  expect(played.plannedPlaces).toEqual(after.places);
  const { perTurn, cap } = data.capital;
  expect(after.capital).toBe(Math.min(cap, before.capital - cost + perTurn));
});

test('the term ends after its last turn, and one more changes nothing', () => {
  const nextTurn: SessionAction = { type: 'nextTurn' };
  let session = opened;
  for (let turn = 1; turn <= data.termTurns; turn++) session = updateSession(session, nextTurn);
  expect(session.game!.state.history).toHaveLength(data.termTurns + 1);
  expect(updateSession(session, nextTurn)).toEqual(session);
});

test('an open detail stays open over a turn, and the old session is left alone', () => {
  const copy = structuredClone(opened);
  const detail = { kind: 'policy', index: cheeseTax } as const;
  const shown = updateSession(opened, { type: 'showDetail', detail });
  const planned = updateSession(shown, plan(cheeseTax, FAR));
  expect(updateSession(planned, { type: 'nextTurn' }).detail).toEqual(detail);
  expect(opened).toEqual(copy);
});
