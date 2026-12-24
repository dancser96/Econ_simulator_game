/**
 * What moved an ordinary variable, as the engine recorded it, effect row by effect row.
 *
 * The `!` after a list lookup tells the type checker that the entry exists: the indexes come
 * from the loaded data, and turn 0 is always there.
 */
import type { ReactElement } from 'react';
import { explainChange } from '../sim/causes.ts';
import type { Causes } from '../sim/causes.ts';
import type { GameData, OrdinaryVariable } from '../sim/model.ts';
import { CauseBars } from './CauseBars.tsx';
import type { CauseRow } from './CauseBars.tsx';
import styles from './DetailPanel.module.css';
import type { FigureProps } from './FigureLink.tsx';
import { formatFigure } from './format.ts';

/** What moved an ordinary variable, since last quarter and since the start of the term. */
export function CauseLists(props: FigureProps & { variable: OrdinaryVariable }): ReactElement {
  const { game, index, variable, onShow } = props;
  const { data, state } = game;
  const { name, unit, min, max, better } = variable;
  const latest = state.history.at(-1)!;
  const previous = state.history.at(-2);
  if (previous === undefined) {
    return <p>No quarter has been played yet, so nothing has moved it.</p>;
  }
  const lately = explainChange(data, previous, latest, index);
  const overall = explainChange(data, state.history[0]!, latest, index);
  const isApproval = data.voterGroups.some(({ approval }) => approval === index);
  return (
    <>
      <h3>Since last quarter</h3>
      <CauseBars rows={listCauseRows(data, lately, onShow)} unit={unit} better={better} />
      <h3>Since the start of the term</h3>
      {isApproval && (
        <p className={styles.small}>
          The approval at the start already contained the policies in force then, so the causes
          count since the start of the term.
        </p>
      )}
      <CauseBars rows={listCauseRows(data, overall, onShow)} unit={unit} better={better} />
      {(lately.heldAtLimit !== 0 || overall.heldAtLimit !== 0) && (
        <p className={styles.small}>
          Held at its limit: {name} stays between {formatFigure(min, unit)} and{' '}
          {formatFigure(max, unit)}. A push beyond an end does not count, and a push back must first
          use it up.
        </p>
      )}
    </>
  );
}

/** Turns the engine's causes into rows with names, each of which opens its panel. */
function listCauseRows(data: GameData, causes: Causes, onShow: FigureProps['onShow']): CauseRow[] {
  const lists = { policy: data.policies, variable: data.variables, situation: data.situations };
  const rows = causes.parts.map(({ source: { kind, index }, amount }): CauseRow => {
    const label = lists[kind][index]!.name;
    return { label, amount, onOpen: () => onShow({ kind, index }) };
  });
  if (causes.heldAtLimit !== 0) {
    rows.push({ label: 'Held at its limit', amount: causes.heldAtLimit, onOpen: null });
  }
  return rows;
}
