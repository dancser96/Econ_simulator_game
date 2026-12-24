/**
 * The yearly budget as two bars on one scale: what comes in above what goes out. The shorter one is
 * filled up with stripes, so the deficit or the surplus is a length and not only a number.
 */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { formatShareOf } from '../../format.ts';
import type { Detail } from '../../session.ts';
import { BudgetBars, PieceSwatch } from './BudgetBars.tsx';
import type { PieceLook } from './BudgetBars.tsx';
import styles from './BudgetTile.module.css';
import { OpenButton } from './OpenButton.tsx';
import { LastChange, Readout } from './Readout.tsx';

interface BudgetProps {
  data: GameData;
  history: TurnRecord[];
  onShow: (detail: Detail) => void;
}

/** Shows revenue, spending, the interest bill and the balance they leave. */
export function BudgetTile(props: BudgetProps): ReactElement {
  const { data, history, onShow } = props;
  const record = history.at(-1)!;
  const { revenue, spending, interest, balance } = data.budget;
  const isDeficit = record.values[balance]! < 0;
  return (
    <section className={styles.tile}>
      <h2 className={styles.heading}>Budget, a year</h2>
      <div className={styles.labels}>
        <BudgetFigure {...props} index={revenue} />
        <div className={isDeficit ? styles.short : styles.over}>
          <BudgetFigure {...props} index={balance} />
        </div>
      </div>
      <BudgetBars data={data} record={record} onShow={onShow}>
        <div className={styles.labels}>
          <BudgetFigure {...props} index={spending} />
          <BudgetFigure {...props} index={interest} />
        </div>
      </BudgetBars>
      <ul className={styles.legend}>
        <LegendEntry look="tax">Your taxes</LegendEntry>
        <LegendEntry look="spending">Your spending</LegendEntry>
        <LegendEntry look="other">Everything else</LegendEntry>
        <LegendEntry look="interest">{data.variables[interest]!.name}</LegendEntry>
        <LegendEntry look={isDeficit ? 'deficit' : 'surplus'}>
          {isDeficit ? 'Deficit' : 'Surplus'}
        </LegendEntry>
      </ul>
    </section>
  );
}

/** One budget figure: its name, amount, share of GDP and last change. */
function BudgetFigure(props: BudgetProps & { index: number }): ReactElement {
  const { data, history, onShow, index } = props;
  const { values } = history.at(-1)!;
  const { name, unit } = data.variables[index]!;
  return (
    <div className={styles.figure}>
      <OpenButton onClick={() => onShow({ kind: 'variable', index })}>{name}</OpenButton>
      <strong className={styles.amount}>
        <Readout value={values[index]!} unit={unit} />
      </strong>
      <span className={styles.small}>
        {formatShareOf(data, values[index]!, values)}{' '}
        <LastChange data={data} history={history} index={index} />
      </span>
    </div>
  );
}

/** What one look of the bars' pieces means. */
function LegendEntry({ look, children }: { look: PieceLook; children: string }): ReactElement {
  return (
    <li>
      <PieceSwatch look={look} />
      {children}
    </li>
  );
}
