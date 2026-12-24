/** The policies, one row each: a name that opens its panel, the slider, the yearly money and the price of a planned change. */
import type { Dispatch, ReactElement } from 'react';
import { leverCost, taxRevenue } from '../sim/budget.ts';
import type { GameData, Policy, TurnRecord } from '../sim/model.ts';
import { planCost } from '../sim/plan.ts';
import { LinkButton } from './FigureLink.tsx';
import { formatCapital, formatFigure, formatShareOf } from './format.ts';
import styles from './PolicyList.module.css';
import { PolicySlider } from './PolicySlider.tsx';
import { findPolicyReach } from './session.ts';
import type { Game, SessionAction } from './session.ts';

/** Lists every policy in the order of the data. */
export function PolicyList(props: { game: Game; dispatch: Dispatch<SessionAction> }): ReactElement {
  const { game, dispatch } = props;
  return (
    <>
      <p className={styles.hint}>
        The grey part of a slider is out of reach of your political capital this turn.
      </p>
      <ul className={styles.list}>
        {game.data.policies.map((policy, index) => (
          <PolicyRow
            key={policy.id}
            game={game}
            index={index}
            onPlan={(place) => dispatch({ type: 'planPolicy', policy: index, place })}
            onOpen={() => dispatch({ type: 'showDetail', detail: { kind: 'policy', index } })}
          />
        ))}
      </ul>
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
  const price = planCost(data, record.places, record.places.with(index, planned));
  return (
    <li className={styles.row}>
      <h3 className={styles.name}>
        <LinkButton onClick={onOpen}>{policy.name}</LinkButton>
      </h3>
      <PolicySlider
        policy={policy}
        current={current}
        planned={planned}
        reach={findPolicyReach(game, index)}
        onPlan={onPlan}
      />
      <PolicyMoney data={data} policy={policy} record={record} place={current} />
      {planned !== current && (
        <p className={styles.price}>
          Costs {formatCapital(price)} political capital{' '}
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
  const amount =
    policy.kind === 'tax'
      ? taxRevenue(policy, place, record.values)
      : leverCost(data, policy, place, record.turn);
  const unit = data.variables[data.budget.revenue]!.unit;
  return (
    <p className={styles.money}>
      {policy.kind === 'tax'
        ? `Brings in ${formatFigure(amount, unit)} a year`
        : `Costs ${formatFigure(amount, unit)} a year now, with its yearly growth`}{' '}
      <span className={styles.share}>{formatShareOf(data, amount, record.values)}</span>
    </p>
  );
}
