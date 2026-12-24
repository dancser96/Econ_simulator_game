/**
 * Turns numbers into the text the screen shows. Every figure, change, date and policy setting goes
 * through here, and the locale is fixed, so two devices show the same text.
 */
import type { GameData, Policy } from '../sim/model.ts';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Writes a number in the fixed locale, with a real minus sign and never a negative zero. */
function writeNumber(value: number, options: Intl.NumberFormatOptions): string {
  const format = new Intl.NumberFormat('en-US', { signDisplay: 'negative', ...options });
  return format.format(value).replace('-', '−');
}

/** The decimals a figure's size calls for: none from 1,000 on, otherwise one. */
function sizeDecimals(value: number): Intl.NumberFormatOptions {
  // 999.95 rounds up to 1,000, so it already counts as large.
  const digits = Math.abs(value) < 999.95 ? 1 : 0;
  return { minimumFractionDigits: digits, maximumFractionDigits: digits };
}

/** Puts the unit after a number; an index is a bare number. */
function attachUnit(text: string, unit: string): string {
  if (unit === 'index') return text;
  return unit.startsWith('%') ? `${text}${unit}` : `${text} ${unit}`;
}

/** A figure with the decimals its size calls for, without its unit. */
export function formatNumber(value: number): string {
  return writeNumber(value, sizeDecimals(value));
}

/** A figure with its unit; the unit "share" becomes a percent. */
export function formatFigure(value: number, unit: string): string {
  if (unit === 'share') return attachUnit(formatNumber(value * 100), '%');
  return attachUnit(formatNumber(value), unit);
}

/** One part of a change, without its sign, with the whole change's decimals so the parts add up. */
export function formatPart(part: number, whole: number, unit: string): string {
  return attachUnit(writeNumber(Math.abs(part), sizeDecimals(whole)), unit);
}

/** Political capital, which is mostly whole, so it shows only the decimals it has. */
export function formatCapital(capital: number): string {
  return writeNumber(capital, { maximumFractionDigits: 1 });
}

/**
 * A change with its sign, or "no change" when it rounds to nothing. A change of a percentage is in
 * points, because "+0.3%" would read as a relative change.
 */
export function formatChange(change: number, unit: string): string {
  const shown = unit === 'share' ? change * 100 : change;
  const text = writeNumber(shown, { ...sizeDecimals(shown), signDisplay: 'exceptZero' });
  if (text === '0.0') return 'no change';
  const isPercentage = unit === 'share' || unit.startsWith('%');
  return isPercentage ? `${text} pts` : attachUnit(text, unit);
}

/** An amount as a percent of the variable that money is compared with. */
export function formatShareOf(data: GameData, amount: number, values: number[]): string {
  const percent = (amount / values[data.shareOf]!) * 100;
  return `${formatFigure(percent, '%')} of ${data.variables[data.shareOf]!.name}`;
}

/**
 * The months a turn covers, such as "Jan–Mar 2026". Turn 0, the starting position, is the period
 * before the start: "Oct–Dec 2025" for a quarterly game that starts in January 2026.
 */
export function formatPeriod(data: GameData, turn: number): string {
  const [startYear, startMonth] = data.startMonth.split('-').map(Number) as [number, number];
  const length = 12 / data.turnsPerYear;
  // Months counted from January of year 0.
  const first = startYear * 12 + startMonth - 1 + (turn - 1) * length;
  const last = first + length - 1;
  return `${MONTHS[first % 12]}–${MONTHS[last % 12]} ${Math.floor(last / 12)}`;
}

/** A policy's setting: "27%" or "A 13th month". */
export function formatPlace(policy: Policy, place: number): string {
  const { choiceName, level } = policy.positions[place]!;
  // A level is a step the player picks, so it shows only the decimals it has.
  return choiceName ?? attachUnit(writeNumber(level, { maximumFractionDigits: 4 }), policy.unit);
}
