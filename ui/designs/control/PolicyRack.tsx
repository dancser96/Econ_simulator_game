/** The rack of controls: one compact row per policy, under a heading per kind. */
import type { Dispatch, ReactElement } from 'react';
import { leverCost, taxRevenue } from '../../../sim/budget.ts';
import type { GameData, Policy, TurnRecord } from '../../../sim/model.ts';
import { planCost } from '../../../sim/plan.ts';
import { formatCapital, formatFigure, formatShareOf } from '../../format.ts';
import { findPolicyReach } from '../../session.ts';
import type { Game, SessionAction } from '../../session.ts';
import { OpenButton } from './OpenButton.tsx';
import { PolicyFader } from './PolicyFader.tsx';
import styles from './PolicyRack.module.css';

const KINDS: { kind: Policy['kind']; title: string; note?: string }[] = [
  { kind: 'tax', title: 'Taxes' },
  { kind: 'spending', title: 'Spending', note: 'Costs now, with their yearly growth' },
  { kind: 'free', title: 'Rules' },
];

/** Lists every policy, within its kind in the order of the data. */
export function PolicyRack(props: { game: Game; dispatch: Dispatch<SessionAction> }): ReactElement {
  const { game, dispatch } = props;
  const { policies } = game.data;
  return (
    <>
      <p className={styles.hint}>
        <span className={styles.sample} aria-hidden="true" />
        The grey part of a slider is out of reach of your political capital this turn.
      </p>
      {KINDS.filter(({ kind }) => policies.some((policy) => policy.kind === kind)).map(
        ({ kind, title, note }) => (
          <div key={kind} data-kind={kind}>
            <div className={styles.kind}>
              <h3>{title}</h3>
              {note !== undefined && <p>{note}</p>}
            </div>
            <ul className={styles.list}>
              {policies.map(
                (policy, index) =>
                  policy.kind === kind && (
                    <PolicyRow
                      key={policy.id}
                      game={game}
                      index={index}
                      onPlan={(place) => dispatch({ type: 'planPolicy', policy: index, place })}
                      onOpen={() =>
                        dispatch({ type: 'showDetail', detail: { kind: 'policy', index } })
                      }
                    />
                  ),
              )}
            </ul>
          </div>
        ),
      )}
    </>
  );
}

/** One policy with what it costs or brings in now, and what changing it would cost. */
function PolicyRow(props: {
  game: Game;
  index: number;
  onPlan: (place: number) => void;
  onOpen: () => void;
}): ReactElement {
  const { game, index, onPlan, onOpen } = props;
  const { data, state, plannedPlaces } = game;
  const record = state.history.at(-1)!;
  const policy = data.policies[index]!;
  const current = record.places[index]!;
  const planned = plannedPlaces[index]!;
  const isPlanned = planned !== current;
  const price = planCost(data, record.places, record.places.with(index, planned));
  return (
    <li className={isPlanned ? `${styles.row} ${styles.planned}` : styles.row}>
      <PolicyFader
        policy={policy}
        title={<OpenButton onClick={onOpen}>{policy.name}</OpenButton>}
        current={current}
        planned={planned}
        reach={findPolicyReach(game, index)}
        onPlan={onPlan}
      />
      <PolicyMoney data={data} policy={policy} record={record} place={current} />
      {isPlanned && (
        <p className={styles.price}>
          Costs {formatCapital(price)} political capital
          <button type="button" aria-label={`Undo ${policy.name}`} onClick={() => onPlan(current)}>
            Undo
          </button>
        </p>
      )}
    </li>
  );
}

/** The yearly money of the place in force; nothing for a policy that moves no money. */
function PolicyMoney(props: {
  data: GameData;
  policy: Policy;
  record: TurnRecord;
  place: number;
}): ReactElement | null {
  const { data, policy, record, place } = props;
  if (policy.kind === 'free') return null;
  const isTax = policy.kind === 'tax';
  const amount = isTax
    ? taxRevenue(policy, place, record.values)
    : leverCost(data, policy, place, record.turn);
  const money = formatFigure(amount, data.variables[data.budget.revenue]!.unit);
  return (
    <p className={styles.money}>
      {isTax ? 'Brings in' : 'Costs'} <span className={styles.amount}>{money}</span> a year
      {!isTax && ' now'}{' '}
      <span className={styles.share}>({formatShareOf(data, amount, record.values)})</span>
    </p>
  );
}
