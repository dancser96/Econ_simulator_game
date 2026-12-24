/**
 * Situations switching on and off. Each has two levels, so that a value hovering around one of them
 * does not make the situation flicker.
 */
import type { GameData, Situation } from './model.ts';

/** Says whether one situation is on, given its reading and whether it was on before. */
function isOn(situation: Situation, value: number, wasOn: boolean): boolean {
  if (situation.onWhen === 'above') {
    return wasOn ? value >= situation.off : value > situation.on;
  }
  return wasOn ? value <= situation.off : value < situation.on;
}

/** Works out which situations are on after a turn, in the order of `data.situations`. */
export function switchSituations(data: GameData, values: number[], wasOn: boolean[]): boolean[] {
  return data.situations.map((situation, index) =>
    isOn(situation, values[situation.reads]!, wasOn[index]!),
  );
}
