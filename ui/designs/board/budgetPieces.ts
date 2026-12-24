/** The pieces of the two budget bars: every line of the budget, the interest bill and the gap. */
import { listBudgetLines } from '../../../sim/budget.ts';
import type { BudgetLine } from '../../../sim/budget.ts';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { formatFigure, formatShareOf } from '../../format.ts';
import type { Detail } from '../../session.ts';

/** One piece of a bar. */
export interface BudgetPiece {
  key: string;
  name: string;
  /** Per year; a deficit is negative, and its piece is as long as its size. */
  amount: number;
  look: 'policy' | 'other' | 'interest' | 'deficit' | 'surplus';
  /** The panel it opens; null for what no policy covers. */
  opens: Detail | null;
}

/** The pieces of both bars in order. The gap stands at the end of the shorter one. */
export function listBudgetPieces(
  data: GameData,
  record: TurnRecord,
): { incoming: BudgetPiece[]; outgoing: BudgetPiece[] } {
  const { interest, balance } = data.budget;
  const lines = listBudgetLines(data, record);
  /** A piece for one of the budget's own figures. */
  const figurePiece = (index: number, look: BudgetPiece['look']): BudgetPiece => ({
    key: look,
    name: data.variables[index]!.name,
    amount: record.values[index]!,
    look,
    opens: { kind: 'variable', index },
  });
  const incoming = namePieces(data, lines.revenue, 'Other revenue');
  const outgoing = [
    ...namePieces(data, lines.spending, 'Other spending'),
    figurePiece(interest, 'interest'),
  ];
  const left = record.values[balance]!;
  if (left < 0) incoming.push(figurePiece(balance, 'deficit'));
  if (left > 0) outgoing.push(figurePiece(balance, 'surplus'));
  return { incoming, outgoing };
}

/** One piece per budget line. */
function namePieces(data: GameData, lines: BudgetLine[], otherName: string): BudgetPiece[] {
  return lines.map(({ policy, amount }) =>
    policy === null
      ? { key: otherName, name: otherName, amount, look: 'other', opens: null }
      : {
          key: data.policies[policy]!.id,
          name: data.policies[policy]!.name,
          amount,
          look: 'policy',
          opens: { kind: 'policy', index: policy },
        },
  );
}

/** A piece in words, such as "VAT: 8,570 billion forint a year, 9.7% of GDP". */
export function describePiece(data: GameData, record: TurnRecord, piece: BudgetPiece): string {
  const { unit } = data.variables[data.budget.balance]!;
  const share = formatShareOf(data, piece.amount, record.values);
  return `${piece.name}: ${formatFigure(piece.amount, unit)} a year, ${share}`;
}
