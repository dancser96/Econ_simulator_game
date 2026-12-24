/**
 * The player's plan before next turn (D-136): what each planned change costs, what it does to the
 * yearly balance and what it pushes on, in the colour of the policy. It is not a forecast on purpose.
 */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { directMoney, planCost } from '../../../sim/plan.ts';
import { ChangeMark } from '../../ChangeMark.tsx';
import { formatCapital, formatPlace } from '../../format.ts';
import { PushList } from '../../PlanPreview.tsx';
import type { Detail, Game } from '../../session.ts';
import { OpenName } from './OpenName.tsx';
import { Pictogram, shapeOfPolicy } from './pictograms.tsx';
import styles from './PlanTray.module.css';

/** The planned changes one below the other; without any, how to make one. */
export function PlanTray(props: { game: Game; onShow: (detail: Detail) => void }): ReactElement {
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
        <p>Nothing is planned for this turn. Press plus or minus on a card.</p>
      </section>
    );
  }
  return (
    <section className={styles.tray}>
      <h2>Your plan</h2>
      <ul className={styles.changes}>
        {changed.map((policy) => (
          <PlannedChange
            key={policy}
            data={data}
            record={record}
            policy={policy}
            to={plannedPlaces[policy]!}
            onShow={onShow}
          />
        ))}
      </ul>
      {changed.length > 1 && (
        <div className={styles.all}>
          <h3>All changes</h3>
          <Prices data={data} record={record} places={plannedPlaces} />
        </div>
      )}
      <p className={styles.note}>
        The real result will differ: people and firms react, spending grows by itself each year, and
        the interest bill follows the debt. Only direct effects are listed here; they spread on
        through the figures they move.
      </p>
    </section>
  );
}

/** One planned change: its name and settings, its price and money, and its pushes. */
function PlannedChange(props: {
  data: GameData;
  record: TurnRecord;
  policy: number;
  to: number;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, record, policy, to, onShow } = props;
  const spec = data.policies[policy]!;
  const from = record.places[policy]!;
  return (
    <li className={styles.change} data-kind={spec.kind}>
      <div className={styles.head} data-opens>
        <span className={styles.shape}>
          <Pictogram shape={shapeOfPolicy(data, policy)} />
        </span>
        <div>
          <h3>
            <OpenName onClick={() => onShow({ kind: 'policy', index: policy })}>
              {spec.name}
            </OpenName>
          </h3>
          <span>
            {formatPlace(spec, from)} → {formatPlace(spec, to)}
          </span>
        </div>
      </div>
      <Prices data={data} record={record} places={record.places.with(policy, to)} />
      <div className={styles.pushes}>
        <PushList data={data} policy={policy} from={from} to={to} onShow={onShow} />
      </div>
    </li>
  );
}

/** The political capital some planned places cost, and what they do to the yearly balance. */
function Prices(props: { data: GameData; record: TurnRecord; places: number[] }): ReactElement {
  const { data, record, places } = props;
  const { unit, better } = data.variables[data.budget.balance]!;
  return (
    <dl className={styles.prices}>
      <dt>Political capital:</dt>
      <dd>{formatCapital(planCost(data, record.places, places))}</dd>
      <dt>Yearly balance, at today's figures:</dt>
      <dd>
        <ChangeMark change={directMoney(data, record, places)} unit={unit} better={better} />
      </dd>
    </dl>
  );
}
