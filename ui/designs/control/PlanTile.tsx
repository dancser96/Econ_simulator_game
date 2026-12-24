/**
 * The plan before next turn (D-136): what each planned change costs, what it does to the yearly
 * balance and what it pushes on. It is not a forecast on purpose.
 */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { directMoney, planCost } from '../../../sim/plan.ts';
import { formatCapital, formatPlace } from '../../format.ts';
import { PushList } from '../../PlanPreview.tsx';
import type { Detail, Game } from '../../session.ts';
import { OpenButton } from './OpenButton.tsx';
import styles from './PlanTile.module.css';
import { Delta } from './Readout.tsx';

/** Lists the planned changes, or says that there are none. */
export function PlanTile(props: { game: Game; onShow: (detail: Detail) => void }): ReactElement {
  const { game, onShow } = props;
  const { data, state, plannedPlaces } = game;
  const record = state.history.at(-1)!;
  const changed = data.policies.flatMap((_, policy) =>
    plannedPlaces[policy] === record.places[policy] ? [] : [policy],
  );
  if (changed.length === 0) {
    return (
      <section className={styles.empty}>
        <h2>Your plan</h2>
        <p>No change yet. Move a policy to see its price and what it pushes on.</p>
      </section>
    );
  }
  return (
    <section className={styles.tile}>
      <table className={styles.changes}>
        <thead>
          <tr>
            <td>
              <h2>Your plan</h2>
            </td>
            <th scope="col">Political capital</th>
            <th scope="col">Yearly balance, at today's figures</th>
          </tr>
        </thead>
        {changed.map((policy) => (
          <PlannedChange
            key={policy}
            data={data}
            record={record}
            policy={policy}
            to={plannedPlaces[policy]!}
            isOnly={changed.length === 1}
            onShow={onShow}
          />
        ))}
        {changed.length > 1 && (
          <tbody>
            <tr className={styles.total}>
              <th scope="row">All changes</th>
              <PriceCells data={data} record={record} places={plannedPlaces} />
            </tr>
          </tbody>
        )}
      </table>
      <p className={styles.note}>
        The real result will differ: people and firms react, spending grows by itself each year, and
        the interest bill follows the debt. Only direct effects are listed here; they spread on
        through the figures they move.
      </p>
    </section>
  );
}

/** One planned change: its name, settings and prices, and below them what it pushes on. */
function PlannedChange(props: {
  data: GameData;
  record: TurnRecord;
  policy: number;
  to: number;
  /** The only change shows its pushes at once; several keep them folded, so the tile stays short. */
  isOnly: boolean;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, record, policy, to, isOnly, onShow } = props;
  const spec = data.policies[policy]!;
  const from = record.places[policy]!;
  return (
    <tbody data-kind={spec.kind}>
      <tr>
        <th scope="row">
          <h3>
            <OpenButton onClick={() => onShow({ kind: 'policy', index: policy })}>
              {spec.name}
            </OpenButton>
            : {formatPlace(spec, from)} → {formatPlace(spec, to)}
          </h3>
        </th>
        <PriceCells data={data} record={record} places={record.places.with(policy, to)} />
      </tr>
      <tr>
        <td colSpan={3}>
          <details open={isOnly} className={styles.pushes}>
            <summary>What it pushes on</summary>
            <PushList data={data} policy={policy} from={from} to={to} onShow={onShow} />
          </details>
        </td>
      </tr>
    </tbody>
  );
}

/** The political capital some planned places cost, and what they do to the yearly balance. */
function PriceCells(props: { data: GameData; record: TurnRecord; places: number[] }): ReactElement {
  const { data, record, places } = props;
  const { unit, better } = data.variables[data.budget.balance]!;
  return (
    <>
      <td className={styles.cost}>{formatCapital(planCost(data, record.places, places))}</td>
      <td className={styles.money}>
        <Delta change={directMoney(data, record, places)} unit={unit} better={better} />
      </td>
    </>
  );
}
