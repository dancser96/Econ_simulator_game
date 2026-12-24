/**
 * The running game as the page holds it, and the one function that changes it.
 *
 * `updateSession` is a reducer: old session and action in, new session out. It must stay pure (no
 * randomness, clock or storage), because React runs it twice in development to expose anything
 * else. Figures that follow from the session, such as the plan's cost, are not stored.
 */
import { clamp } from '../sim/curves.ts';
import { advanceTurn, isOver } from '../sim/game.ts';
import type { GameData, GameState, TurnRecord } from '../sim/model.ts';
import { findReach, listChanges, planCost } from '../sim/plan.ts';

/** A game in progress, with the changes planned for the quarter being decided. */
export interface Game {
  /** The scenario's folder name, which a save needs. */
  scenario: string;
  data: GameData;
  state: GameState;
  /** Per policy, the planned place; equal to the current one where nothing is planned. */
  plannedPlaces: number[];
}

/** What has its details open; `index` is its place in the list in `GameData`. */
export type Detail =
  { kind: 'variable' | 'policy'; index: number } | { kind: 'situation'; index: number };

/** Everything the page remembers. */
export interface Session {
  game: Game | null;
  detail: Detail | null;
}

/** Everything the player can do that changes the session. */
export type SessionAction =
  | { type: 'openGame'; scenario: string; data: GameData; state: GameState }
  | { type: 'planPolicy'; policy: number; place: number }
  | { type: 'nextTurn' }
  | { type: 'showDetail'; detail: Detail | null };

/** The session when the page opens. */
export const START_SESSION: Session = { game: null, detail: null };

/** The reducer: returns the session after one action. */
export function updateSession(session: Session, action: SessionAction): Session {
  const { game } = session;
  switch (action.type) {
    case 'openGame': {
      const { scenario, data, state } = action;
      const plannedPlaces = latestRecord(state).places;
      return { game: { scenario, data, state, plannedPlaces }, detail: null };
    }
    case 'planPolicy':
      return game === null
        ? session
        : { ...session, game: planPolicy(game, action.policy, action.place) };
    case 'nextTurn':
      return game === null ? session : { ...session, game: playTurn(game) };
    case 'showDetail':
      return { ...session, detail: action.detail };
  }
}

/** The lowest and highest place political capital reaches this turn, beside the other changes. */
export function findPolicyReach(game: Game, policy: number): { lowest: number; highest: number } {
  const { data, state, plannedPlaces } = game;
  const { places, capital } = latestRecord(state);
  const current = places[policy]!;
  const otherCost = planCost(data, places, plannedPlaces.with(policy, current));
  return findReach(data.policies[policy]!, current, capital - otherCost);
}

/** Plans a place for one policy, cut off where the capital left by the other changes runs out. */
function planPolicy(game: Game, policy: number, place: number): Game {
  const { lowest, highest } = findPolicyReach(game, policy);
  const plannedPlaces = game.plannedPlaces.with(policy, clamp(place, lowest, highest));
  return { ...game, plannedPlaces };
}

/** Plays the planned changes; a finished game stays as it is. */
function playTurn(game: Game): Game {
  const { data, state, plannedPlaces } = game;
  if (isOver(data, state)) return game;
  const changes = listChanges(data, latestRecord(state).places, plannedPlaces);
  return { ...game, state: advanceTurn(data, state, changes) };
}

/** The record of the latest turn; turn 0 is always there. */
function latestRecord(state: GameState): TurnRecord {
  return state.history.at(-1)!;
}
