/** The debt beside the budget: a tower of blocks, each worth ten percent of GDP. */
import type { ReactElement } from 'react';
import type { GameData } from '../../../sim/model.ts';
import { formatFigure } from '../../format.ts';
import type { Detail, Game } from '../../session.ts';
import styles from './DebtTower.module.css';
import { OpenName } from './OpenName.tsx';

const BLOCK = 10;

/** The debt's share of GDP, and where a situation starts; nothing where the data has no such share. */
export function DebtTower(props: {
  game: Game;
  onShow: (detail: Detail) => void;
}): ReactElement | null {
  const { game, onShow } = props;
  const { data, state } = game;
  const index = findDebtShare(data);
  if (index === -1) return null;
  const { name, unit } = data.variables[index]!;
  const share = state.history.at(-1)!.values[index]!;
  const limits = data.situations.filter(
    ({ reads, onWhen }) => reads === index && onWhen === 'above',
  );
  const highest = Math.max(share, ...limits.map(({ on }) => on));
  const top = (Math.floor(highest / BLOCK) + 1) * BLOCK;
  const floors = Array.from({ length: top / BLOCK }, (_, i) => i * BLOCK);
  return (
    <div className={styles.debt} data-opens="row">
      <div className={styles.tower} aria-hidden="true">
        {floors.map((from) => (
          <span key={from} className={styles.floor}>
            <span
              className={styles.fill}
              style={{ width: `${Math.min(1, Math.max(0, (share - from) / BLOCK)) * 100}%` }}
            />
          </span>
        ))}
        {limits.map(({ id, on }) => (
          <span key={id} className={styles.limit} style={{ bottom: `${(on / top) * 100}%` }} />
        ))}
      </div>
      <div className={styles.text}>
        <OpenName onClick={() => onShow({ kind: 'variable', index })}>{name}</OpenName>
        <strong className={styles.share}>{formatFigure(share, unit)}</strong>
        {limits.map(({ id, name: situation, on }) => (
          <span key={id} className={styles.note}>
            Dashed line: {situation} starts above {formatFigure(on, unit)}
          </span>
        ))}
      </div>
    </div>
  );
}

/** The figure that is the debt as a share of what money is compared with; -1 where there is none. */
function findDebtShare(data: GameData): number {
  return data.variables.findIndex(
    (variable) =>
      variable.kind === 'derived' &&
      variable.formula === 'share' &&
      variable.of === data.budget.debt &&
      variable.over === data.shareOf,
  );
}
