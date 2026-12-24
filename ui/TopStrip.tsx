/** The strip that stays in view: the quarter, the capital, the money figures and "Next turn". */
import type { ReactElement } from 'react';
import { planCost } from '../sim/plan.ts';
import { LinkButton } from './FigureLink.tsx';
import { formatCapital, formatFigure, formatPeriod, formatShareOf } from './format.ts';
import { FigureChange } from './KeyFigures.tsx';
import type { Detail, Game } from './session.ts';
import styles from './TopStrip.module.css';

/** Shows what every decision is weighed against, and ends the turn. */
export function TopStrip(props: {
  game: Game;
  onNextTurn: () => void;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { game, onNextTurn, onShow } = props;
  const { data, state, plannedPlaces } = game;
  const record = state.history.at(-1)!;
  const turn = state.history.length;
  const { balance, debt, interest } = data.budget;
  const cost = planCost(data, record.places, plannedPlaces);
  return (
    <header className={styles.strip}>
      <strong className={styles.country}>{data.name}</strong>
      <div>
        <strong className={styles.value}>
          Turn {turn} of {data.termTurns}
        </strong>
        <span className={styles.small}>{formatPeriod(data, turn)}</span>
      </div>
      <div>
        <span className={styles.label}>Political capital</span>
        <strong className={styles.value}>{formatCapital(record.capital)}</strong>
        {cost > 0 && <span className={styles.small}>Plan: −{formatCapital(cost)}</span>}
        <span className={styles.income}>
          +{formatCapital(data.capital.perTurn)} a turn, at most {formatCapital(data.capital.cap)}
        </span>
      </div>
      {[balance, debt, interest].map((index) => (
        <div key={index}>
          <span className={styles.label}>
            <LinkButton onClick={() => onShow({ kind: 'variable', index })}>
              {data.variables[index]!.name}
            </LinkButton>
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
