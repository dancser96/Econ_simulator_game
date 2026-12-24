/** The key figures as tiles, and below them all the others that have a theme. */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { formatFigure, formatShareOf } from '../../format.ts';
import { FigureChange } from '../../KeyFigures.tsx';
import type { Detail } from '../../session.ts';
import { BigFigure } from './BigFigure.tsx';
import styles from './FigureTiles.module.css';
import { OpenName } from './OpenName.tsx';
import { Pictogram, shapeOfVariable } from './pictograms.tsx';

interface FigureListProps {
  data: GameData;
  history: TurnRecord[];
  onShow: (detail: Detail) => void;
}

/** The key figures in the order of the data, then "More figures", closed at first. */
export function FigureTiles({ data, history, onShow }: FigureListProps): ReactElement {
  /** The tiles of the variables that pass a test. */
  const listTiles = (wanted: (index: number) => boolean): ReactElement[] =>
    data.variables.flatMap(({ id }, index) =>
      wanted(index)
        ? [<FigureTile key={id} data={data} history={history} index={index} onShow={onShow} />]
        : [],
    );
  const themes = [...new Set(data.variables.flatMap(({ theme }) => theme ?? []))];
  return (
    <section>
      <h2 className={styles.heading}>Key figures</h2>
      <ul className={styles.tiles}>{listTiles((index) => data.variables[index]!.key)}</ul>
      <details className={styles.more}>
        <summary>More figures</summary>
        {themes.map((theme) => {
          const tiles = listTiles(
            (index) => data.variables[index]!.theme === theme && !data.variables[index]!.key,
          );
          return (
            tiles.length > 0 && (
              <div key={theme}>
                <h3 className={styles.theme}>{theme}</h3>
                <ul className={styles.tiles}>{tiles}</ul>
              </div>
            )
          );
        })}
      </details>
    </section>
  );
}

/** One figure: the two budget totals also show their share of GDP. */
function FigureTile(props: FigureListProps & { index: number }): ReactElement {
  const { data, history, index, onShow } = props;
  const { values } = history.at(-1)!;
  const { name, unit } = data.variables[index]!;
  const isTotal = index === data.budget.revenue || index === data.budget.spending;
  return (
    <li className={styles.tile} data-opens="card">
      <span className={styles.shape}>
        <Pictogram shape={shapeOfVariable(data, index)} />
      </span>
      <span className={styles.name}>
        <OpenName onClick={() => onShow({ kind: 'variable', index })}>{name}</OpenName>
      </span>
      <BigFigure text={formatFigure(values[index]!, unit)} />
      <small className={styles.note}>
        <FigureChange data={data} history={history} index={index} />
      </small>
      {isTotal && (
        <small className={styles.note}>{formatShareOf(data, values[index]!, values)}</small>
      )}
    </li>
  );
}
