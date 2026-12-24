/** The budget's card: the two bars between their totals, with the debt's tower beside them. */
import type { ReactElement, ReactNode } from 'react';
import { formatFigure, formatShareOf } from '../../format.ts';
import { FigureChange } from '../../KeyFigures.tsx';
import type { Detail, Game } from '../../session.ts';
import { BudgetBars } from './BudgetBars.tsx';
import styles from './BudgetScale.module.css';
import { DebtTower } from './DebtTower.tsx';
import { OpenName } from './OpenName.tsx';

/** The money of the latest quarter, as yearly amounts. */
export function BudgetScale(props: { game: Game; onShow: (detail: Detail) => void }): ReactElement {
  const { game, onShow } = props;
  const { revenue, spending, interest, balance } = game.data.budget;
  const isDeficit = game.state.history.at(-1)!.values[balance]! < 0;
  return (
    <section className={styles.board}>
      <div>
        <div className={styles.top}>
          <h2 className={styles.heading}>The budget</h2>
          {/* The two pieces at the ends of the bars, with their colours. */}
          <Total game={game} index={interest} onShow={onShow}>
            <span className={styles.interest} aria-hidden="true" />
          </Total>
          <Total game={game} index={balance} onShow={onShow}>
            <span className={isDeficit ? styles.deficit : styles.surplus} aria-hidden="true" />
          </Total>
        </div>
        <BudgetBars
          game={game}
          above={<Total game={game} index={revenue} onShow={onShow} />}
          below={<Total game={game} index={spending} onShow={onShow} />}
          onShow={onShow}
        />
      </div>
      <DebtTower game={game} onShow={onShow} />
    </section>
  );
}

/**
 * A total's name, which opens its panel, with its amount. One with a swatch stands in the strip
 * too, so only the others add their share of GDP and their change.
 */
function Total(props: {
  game: Game;
  index: number;
  onShow: (detail: Detail) => void;
  /** A swatch in the colour of its piece. */
  children?: ReactNode;
}): ReactElement {
  const { game, index, onShow, children: swatch } = props;
  const { data, state } = game;
  const { values } = state.history.at(-1)!;
  const { name, unit } = data.variables[index]!;
  return (
    <p className={styles.total} data-opens="row">
      {swatch}
      <OpenName onClick={() => onShow({ kind: 'variable', index })}>{name}</OpenName>{' '}
      <strong>{formatFigure(values[index]!, unit)}</strong>
      {swatch === undefined && (
        <small>
          {formatShareOf(data, values[index]!, values)}{' '}
          <FigureChange data={data} history={state.history} index={index} />
        </small>
      )}
    </p>
  );
}
