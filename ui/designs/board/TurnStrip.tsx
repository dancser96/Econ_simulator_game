/** The strip that stays in view: the turn track, the capital's tokens, the money and "Next turn". */
import type { ReactElement } from 'react';
import { planCost } from '../../../sim/plan.ts';
import { formatCapital, formatFigure, formatPeriod, formatShareOf } from '../../format.ts';
import { FigureChange } from '../../KeyFigures.tsx';
import type { Detail, Game } from '../../session.ts';
import { OpenName } from './OpenName.tsx';
import styles from './TurnStrip.module.css';

/** Shows what every decision is weighed against, and ends the turn. */
export function TurnStrip(props: {
  game: Game;
  onNextTurn: () => void;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { game, onNextTurn, onShow } = props;
  const { data, state } = game;
  const record = state.history.at(-1)!;
  const turn = state.history.length;
  const { balance, debt, interest } = data.budget;
  return (
    <header className={styles.strip}>
      <div className={styles.turn}>
        <strong className={styles.country}>{data.name}</strong>
        <strong className={styles.value}>
          Turn {turn} of {data.termTurns}
        </strong>
        <span className={styles.small}>{formatPeriod(data, turn)}</span>
        <TurnTrack turn={turn} last={data.termTurns} perYear={data.turnsPerYear} />
      </div>
      <CapitalTokens game={game} />
      {[balance, debt, interest].map((index) => (
        <div key={index} className={styles.money} data-opens>
          <span className={styles.label}>
            <OpenName onClick={() => onShow({ kind: 'variable', index })}>
              {data.variables[index]!.name}
            </OpenName>
          </span>
          <strong className={styles.value}>
            {formatFigure(record.values[index]!, data.variables[index]!.unit)}
          </strong>
          <span className={styles.small}>
            {formatShareOf(data, record.values[index]!, record.values)}
          </span>
          <span className={styles.small}>
            <FigureChange data={data} history={state.history} index={index} />
          </span>
        </div>
      ))}
      <button type="button" className={styles.next} onClick={onNextTurn}>
        {turn === data.termTurns ? 'Hold the election' : 'Next turn'}
      </button>
    </header>
  );
}

/** One space per turn, in groups of a year; the current one is marked. */
function TurnTrack(props: { turn: number; last: number; perYear: number }): ReactElement {
  const { turn, last, perYear } = props;
  const spaces = Array.from({ length: last }, (_, i) => i + 1);
  return (
    <span className={styles.track} aria-hidden="true">
      {spaces.map((space) => (
        <span
          key={space}
          className={space < turn ? styles.past : space === turn ? styles.now : styles.ahead}
          data-year-end={space % perYear === 0 || undefined}
        />
      ))}
    </span>
  );
}

/** One token per point of capital up to the cap: held, to be spent by the plan (hollow) or empty. */
function CapitalTokens({ game }: { game: Game }): ReactElement {
  const { data, state, plannedPlaces } = game;
  const { capital, places } = state.history.at(-1)!;
  const { perTurn, cap } = data.capital;
  const cost = planCost(data, places, plannedPlaces);
  const tokens = Array.from({ length: Math.ceil(cap) }, (_, i) => {
    if (i < capital - cost) return styles.held;
    return i < capital ? styles.spent : styles.empty;
  });
  return (
    <div className={styles.capital}>
      <span className={styles.label}>Political capital</span>
      <span className={styles.purse}>
        <strong className={styles.points}>{formatCapital(capital)}</strong>
        <span className={styles.tokens} aria-hidden="true">
          {tokens.map((look, i) => (
            <span key={i} className={look} />
          ))}
        </span>
      </span>
      <span className={styles.small}>
        {cost > 0 && <strong className={styles.plan}>Plan: −{formatCapital(cost)}</strong>}
        <span>
          +{formatCapital(perTurn)} a turn, at most {formatCapital(cap)}
        </span>
      </span>
    </div>
  );
}
