/** The bar that stays in view: the term, political capital, the money figures and "Next turn". */
import type { ReactElement } from 'react';
import { planCost } from '../../../sim/plan.ts';
import { formatCapital, formatPeriod, formatShareOf } from '../../format.ts';
import type { Detail, Game } from '../../session.ts';
import { CellMeter } from './CellMeter.tsx';
import { OpenButton } from './OpenButton.tsx';
import { LastChange, Readout } from './Readout.tsx';
import styles from './TopBar.module.css';

/** Shows what every decision is weighed against, and ends the turn. */
export function TopBar(props: {
  game: Game;
  onNextTurn: () => void;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { game, onNextTurn, onShow } = props;
  const { data, state } = game;
  const turn = state.history.length;
  const { balance, debt, interest } = data.budget;
  return (
    <header className={styles.bar}>
      <div className={styles.term}>
        <strong className={styles.country}>{data.name}</strong>
        <span className={styles.turn}>
          <strong>
            Turn {turn} of {data.termTurns}
          </strong>
          <span className={styles.period}>{formatPeriod(data, turn)}</span>
        </span>
        <CellMeter value={turn} max={data.termTurns} cells={data.termTurns} tone="plain" />
      </div>
      <Capital game={game} />
      {[balance, debt, interest].map((index) => (
        <MoneyFigure key={index} game={game} index={index} onShow={onShow} />
      ))}
      <button type="button" className={styles.next} onClick={onNextTurn}>
        {turn === data.termTurns ? 'Hold the election' : 'Next turn'}
      </button>
    </header>
  );
}

/** Political capital as cells: what is left, and in amber what the plan would spend. */
function Capital({ game }: { game: Game }): ReactElement {
  const { data, state, plannedPlaces } = game;
  const { capital, places } = state.history.at(-1)!;
  const { perTurn, cap } = data.capital;
  const cost = planCost(data, places, plannedPlaces);
  return (
    <div className={styles.capital}>
      <span className={styles.label}>Political capital</span>
      <span className={styles.stock}>
        <strong className={styles.value}>{formatCapital(capital)}</strong>
        {cost > 0 && <span className={styles.plan}>Plan: −{formatCapital(cost)}</span>}
      </span>
      <CellMeter
        value={capital - cost}
        planned={cost}
        max={cap}
        cells={Math.ceil(cap)}
        tone="plain"
      />
      <span className={styles.small}>
        +{formatCapital(perTurn)} a turn, at most {formatCapital(cap)}
      </span>
    </div>
  );
}

/** One money figure with its share of GDP and its last change. */
function MoneyFigure(props: {
  game: Game;
  index: number;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { game, index, onShow } = props;
  const { data, state } = game;
  const { values } = state.history.at(-1)!;
  const { name, unit } = data.variables[index]!;
  return (
    <div className={styles.money}>
      <span className={styles.label}>
        <OpenButton wholeTile onClick={() => onShow({ kind: 'variable', index })}>
          {name}
        </OpenButton>
      </span>
      <strong className={styles.value}>
        <Readout value={values[index]!} unit={unit} />
      </strong>
      <span className={styles.small}>
        <span>{formatShareOf(data, values[index]!, values)}</span>{' '}
        <LastChange data={data} history={state.history} index={index} />
      </span>
    </div>
  );
}
