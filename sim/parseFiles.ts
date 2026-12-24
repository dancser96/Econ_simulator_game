/**
 * Turns the text of one data file into objects of the right shape.
 *
 * Every problem is added to a list with its file, its line or row, and the bad value, and reading
 * goes on, so that an author sees all of them at once. A YAML file also comes back with a function
 * that finds the line of any field, for the checks that run later.
 */
import { CsvError, parse } from 'csv-parse/browser/esm/sync';
import { isMap, isNode, LineCounter, parseDocument } from 'yaml';
import type { Document, YAMLError } from 'yaml';
import type { z } from 'zod';
import { EFFECT_COLUMNS, effectSchema } from './schema.ts';
import type { RawEffect } from './schema.ts';

/** Where a value sits inside a file, from the outside in, such as `[3, 'was', 'level']`. */
export type FieldPath = readonly PropertyKey[];

/** Names a place for a message, such as `variables.yaml, line 12: min`. */
export type DescribePlace = (path: FieldPath) => string;

/** A YAML file whose shape is right. */
export interface ParsedYaml<T> {
  value: T;
  describePlace: DescribePlace;
}

type Issue = z.core.$ZodIssue;

/** What the CSV parser gives per row: the cells by column, the line it ends on, and, if their
 * number is wrong, an error that holds them all. */
interface CsvRecord {
  record: Record<string, string>;
  info: { lines: number; error?: { record: string[] } };
}

const TYPE_WORDS: Record<string, string> = {
  number: 'a number',
  int: 'a whole number',
  string: 'text',
  boolean: 'true or false',
  array: 'a list',
  object: 'a map',
  record: 'a map',
};

const NUMBER_COLUMNS = ['weight', 'threshold', 'lag', 'phase_in', 'instant_share'];

/** Reads and shape-checks one YAML file; returns null if it added to `problems`. */
export function parseYamlFile<T>(
  fileName: string,
  text: string | undefined,
  schema: z.ZodType<T>,
  problems: string[],
): ParsedYaml<T> | null {
  if (text === undefined) {
    problems.push(`${fileName}: missing file`);
    return null;
  }
  const lines = new LineCounter();
  const doc = parseDocument(text, { lineCounter: lines, prettyErrors: false });
  if (doc.errors.length > 0) {
    // A broken file would only produce misleading shape problems, so stop at the syntax.
    for (const error of dropKnockOnErrors(doc.errors)) {
      const { line } = lines.linePos(error.pos[0]);
      const badLine = text.split('\n')[line - 1]?.trim();
      problems.push(`${fileName}, line ${line}: ${error.message}, got ${showValue(badLine)}`);
    }
    return null;
  }

  /** Names a field by its line and its path, leaving out the position in a top-level list. */
  const describePlace = (path: FieldPath): string => {
    const { line } = lines.linePos(findOffset(doc, path));
    const field = (typeof path[0] === 'number' ? path.slice(1) : path).join('.');
    return `${fileName}, line ${line}${field === '' ? '' : `: ${field}`}`;
  };
  const value: unknown = doc.toJS();
  const result = schema.safeParse(value);
  if (result.success) return { value: result.data, describePlace };
  for (const { path, message } of listShapeProblems(result.error.issues, value)) {
    problems.push(`${describePlace(path)}: ${message}`);
  }
  return null;
}

/** Keeps the errors up to the first that is not a duplicate key; later ones follow from it. */
function dropKnockOnErrors(errors: YAMLError[]): YAMLError[] {
  const first = errors.findIndex(({ code }) => code !== 'DUPLICATE_KEY');
  return first < 0 ? errors : errors.slice(0, first + 1);
}

/** Reads and shape-checks the effects file; returns only the rows that are right. */
export function parseEffectsCsv(
  fileName: string,
  text: string | undefined,
  problems: string[],
): RawEffect[] {
  if (text === undefined) {
    problems.push(`${fileName}: missing file`);
    return [];
  }
  const header = text
    .replace(/^\uFEFF/, '')
    .split('\n')[0]
    ?.trim();
  const expected = EFFECT_COLUMNS.join(',');
  if (header !== expected) {
    problems.push(`${fileName}, row 1: expected the columns ${expected}, got ${showValue(header)}`);
    return [];
  }

  const effects: RawEffect[] = [];
  for (const { record, info } of readCsvRecords(fileName, text, problems)) {
    const place = `${fileName}, row ${info.lines}`;
    if (info.error) {
      problems.push(
        `${place}: expected ${EFFECT_COLUMNS.length} cells, got ${info.error.record.length}`,
      );
      continue;
    }
    const cells = { row: info.lines, ...convertCells(record) };
    const result = effectSchema.safeParse(cells);
    if (result.success) {
      effects.push(result.data);
      continue;
    }
    for (const { path, message } of listShapeProblems(result.error.issues, cells)) {
      problems.push(`${place}, ${path.join('.')}: ${message}`);
    }
  }
  return effects;
}

/** Splits CSV text into records; one with a wrong number of cells is kept and has an error. */
function readCsvRecords(fileName: string, text: string, problems: string[]): CsvRecord[] {
  try {
    return parse<CsvRecord>(text, {
      columns: true,
      info: true,
      bom: true,
      trim: true,
      skip_empty_lines: true,
      relax_column_count: true,
    });
  } catch (error) {
    if (!(error instanceof CsvError)) throw error;
    problems.push(`${fileName}, row ${String(error.lines)}: ${error.message}`);
    return [];
  }
}

/** Drops empty cells and turns number cells into numbers; text that is no number stays text. */
function convertCells(record: Record<string, string>): Record<string, string | number> {
  const given = Object.entries(record).filter(([, cell]) => cell !== '');
  return Object.fromEntries(
    given.map(([column, cell]) => {
      const isNumber = NUMBER_COLUMNS.includes(column) && !Number.isNaN(Number(cell));
      return [column, isNumber ? Number(cell) : cell];
    }),
  );
}

/** Finds where a field starts in the text; a missing one gives its closest existing parent. */
function findOffset(doc: Document, path: FieldPath): number {
  const node = doc.getIn(path, true);
  if (isNode(node) && node.range) return node.range[0];
  const parent = doc.getIn(path.slice(0, -1), true);
  // An unknown field without a value has no node of its own, but its key has.
  const key = isMap(parent) && parent.items.find((item) => String(item.key) === path.at(-1))?.key;
  if (isNode(key) && key.range) return key.range[0];
  return path.length === 0 ? 0 : findOffset(doc, path.slice(0, -1));
}

/** Turns zod's issues into one message per bad field. */
function listShapeProblems(
  issues: Issue[],
  value: unknown,
): { path: PropertyKey[]; message: string }[] {
  return issues.flatMap(expandUnion).flatMap((issue) => {
    if (issue.code === 'unrecognized_keys') {
      return issue.keys.map((key) => ({ path: [...issue.path, key], message: 'unknown field' }));
    }
    return [{ path: issue.path, message: describeIssue(issue, readPath(value, issue.path)) }];
  });
}

/**
 * Replaces a failed "either this shape or that one" by the problems of the shape the author meant:
 * the one that knows most of the fields given. In a tie, the schema's own message stands.
 */
function expandUnion(issue: Issue): Issue[] {
  if (issue.code !== 'invalid_union') return [issue];
  const counts = issue.errors.map(countUnknownFields);
  const fewest = Math.min(...counts);
  const closest = issue.errors.filter((_, index) => counts[index] === fewest);
  if (closest.length !== 1) return [issue];
  return closest
    .flat()
    .map((inner) => ({ ...inner, path: [...issue.path, ...inner.path] }))
    .flatMap(expandUnion);
}

/** Counts the fields that a shape does not know. */
function countUnknownFields(issues: Issue[]): number {
  return issues
    .map((issue) => (issue.code === 'unrecognized_keys' ? issue.keys.length : 0))
    .reduce((sum, count) => sum + count, 0);
}

/** Says what was expected and what was found. */
function describeIssue(issue: Issue, value: unknown): string {
  if (value === undefined) return 'missing';
  if (issue.code === 'invalid_union' && issue.errors.length > 0) return issue.message;
  return `${describeExpected(issue)}, got ${showValue(value)}`;
}

/** Says what a field should have held. */
function describeExpected(issue: Issue): string {
  if (issue.code === 'invalid_type') {
    return `expected ${TYPE_WORDS[issue.expected] ?? issue.expected}`;
  }
  if (issue.code === 'invalid_value') return `expected one of ${issue.values.join(', ')}`;
  return issue.message;
}

/** Follows a path into nested objects and lists; undefined if it leads nowhere. */
function readPath(value: unknown, path: FieldPath): unknown {
  return path.reduce<unknown>(
    (node, key) => (node as Record<PropertyKey, unknown> | null | undefined)?.[key],
    value,
  );
}

/** Shows a bad value in a message: text in quotes, a list by its length, a map by its type only. */
function showValue(value: unknown): string {
  if (Array.isArray(value)) return `a list of ${value.length}`;
  if (typeof value === 'object' && value !== null) return 'a map';
  return typeof value === 'string' ? JSON.stringify(value) : String(value);
}
