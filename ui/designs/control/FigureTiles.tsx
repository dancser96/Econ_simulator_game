/** The key figures, a tile each, and below them the other figures that have a theme. */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { formatShareOf } from '../../format.ts';
import { readRange } from '../../LineChart.tsx';
import type { Detail } from '../../session.ts';
import styles from './FigureTiles.module.css';
import { OpenButton } from './OpenButton.tsx';
import { LastChange, Readout } from './Readout.tsx';
import { Sparkline } from './Sparkline.tsx';

interface FigureProps {
  data: GameData;
  history: TurnRecord[];
  onShow: (detail: Detail) => void;
}

/** Lists the key figures in the order of the data, then "More figures", closed at first. */
export function FigureTiles(props: FigureProps): ReactElement {
  const { variables } = props.data;
  const themes = [...new Set(variables.flatMap(({ theme }) => theme ?? []))];
  /** The places of the variables under a theme that are not key figures. */
  const listOthers = (theme: string): number[] =>
    variables.flatMap((variable, index) =>
      variable.theme === theme && !variable.key ? [index] : [],
    );
  return (
    <>
      <ul className={styles.tiles}>
        {variables.map(
          ({ id, key }, index) => key && <FigureTile key={id} {...props} index={index} />,
        )}
      </ul>
      <details className={styles.more}>
        <summary>More figures</summary>
        <div className={styles.themes}>
          {themes
            .filter((theme) => listOthers(theme).length > 0)
            .map((theme) => (
              <div key={theme} className={styles.theme}>
                <h3>{theme}</h3>
                <ul>
                  {listOthers(theme).map((index) => (
                    <FigureRow key={index} {...props} index={index} />
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </details>
    </>
  );
}

/** A key figure: its name, a large value, its last change and the line of its history. */
function FigureTile(props: FigureProps & { index: number }): ReactElement {
  const { data, history, onShow, index } = props;
  const variable = data.variables[index]!;
  const { name, unit } = variable;
  const values = history.map((record) => record.values[index]!);
  return (
    <li className={styles.tile}>
      <span className={styles.name}>
        <OpenButton wholeTile onClick={() => onShow({ kind: 'variable', index })}>
          {name}
        </OpenButton>
      </span>
      <strong className={styles.value}>
        <Readout value={values.at(-1)!} unit={unit} />
      </strong>
      <span className={styles.change}>
        <LastChange data={data} history={history} index={index} />
      </span>
      <Sparkline values={values} unit={unit} range={readRange(variable)} turns={data.termTurns} />
    </li>
  );
}

/** One of the other figures. The two budget totals also show their share of GDP. */
function FigureRow(props: FigureProps & { index: number }): ReactElement {
  const { data, history, onShow, index } = props;
  const { values } = history.at(-1)!;
  const { name, unit } = data.variables[index]!;
  const isTotal = index === data.budget.revenue || index === data.budget.spending;
  return (
    <li className={styles.row}>
      <OpenButton wholeTile onClick={() => onShow({ kind: 'variable', index })}>
        {name}
      </OpenButton>
      <span className={styles.reading}>
        <Readout value={values[index]!} unit={unit} />
        {isTotal && <small>{formatShareOf(data, values[index]!, values)}</small>}
        <small>
          <LastChange data={data} history={history} index={index} />
        </small>
      </span>
    </li>
  );
}
