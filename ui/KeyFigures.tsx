/** The figures that are always in view, and below them all the others that have a theme. */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../sim/model.ts';
import { ChangeMark } from './ChangeMark.tsx';
import { LinkButton } from './FigureLink.tsx';
import { formatFigure, formatShareOf } from './format.ts';
import styles from './KeyFigures.module.css';
import type { Detail } from './session.ts';

/** How much a figure changed in the last turn; nothing before the first turn is played. */
export function FigureChange(props: {
  data: GameData;
  history: TurnRecord[];
  /** The variable's place in `GameData.variables`. */
  index: number;
}): ReactElement | null {
  const { data, history, index } = props;
  if (history.length < 2) return null;
  const { unit, better } = data.variables[index]!;
  const change = history.at(-1)!.values[index]! - history.at(-2)!.values[index]!;
  return <ChangeMark change={change} unit={unit} better={better} />;
}

/**
 * One figure in a list: a name that opens its panel, the value and the last change. The two budget
 * totals also show their share of GDP.
 */
export function FigureRow(props: {
  data: GameData;
  history: TurnRecord[];
  index: number;
  /** The variable's name, or the voter group's for an approval. */
  name: string;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, history, index, name, onShow } = props;
  const { values } = history.at(-1)!;
  const isTotal = index === data.budget.revenue || index === data.budget.spending;
  return (
    <div className={styles.row}>
      <dt>
        <LinkButton onClick={() => onShow({ kind: 'variable', index })}>{name}</LinkButton>
      </dt>
      <dd>
        <span className={styles.value}>
          {formatFigure(values[index]!, data.variables[index]!.unit)}
        </span>
        <span className={styles.note}>
          <FigureChange data={data} history={history} index={index} />
        </span>
        {isTotal && (
          <span className={styles.note}>{formatShareOf(data, values[index]!, values)}</span>
        )}
      </dd>
    </div>
  );
}

/** Lists the key figures in the order of the data, then "More figures", closed at first. */
export function KeyFigures(props: {
  data: GameData;
  history: TurnRecord[];
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, history, onShow } = props;
  /** The rows of the variables that pass a test. */
  const listRows = (wanted: (index: number) => boolean): ReactElement[] =>
    data.variables.flatMap(({ id, name }, index) =>
      wanted(index)
        ? [
            <FigureRow
              key={id}
              data={data}
              history={history}
              index={index}
              name={name}
              onShow={onShow}
            />,
          ]
        : [],
    );
  const themes = [...new Set(data.variables.flatMap(({ theme }) => theme ?? []))];
  return (
    <>
      <dl className={styles.list}>{listRows((index) => data.variables[index]!.key)}</dl>
      <details className={styles.more}>
        <summary>More figures</summary>
        {themes.map((theme) => {
          const rows = listRows(
            (index) => data.variables[index]!.theme === theme && !data.variables[index]!.key,
          );
          return (
            rows.length > 0 && (
              <div key={theme}>
                <h3 className={styles.theme}>{theme}</h3>
                <dl className={styles.list}>{rows}</dl>
              </div>
            )
          );
        })}
      </details>
    </>
  );
}
