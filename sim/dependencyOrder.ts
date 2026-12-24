/**
 * The order in which variables are computed within a turn: each one after everything it needs.
 *
 * Nodes are the numbers 0 to count − 1. An edge `[a, b]` means b needs a first. The lists are
 * small (tens of variables), so plain searches are fast enough.
 */

/** Returns every node, each after the nodes that point at it; ties go to the lower number. */
export function orderVariables(count: number, edges: [number, number][]): number[] {
  const loop = findLoop(count, edges);
  if (loop) throw new Error(`Cannot order variables: loop through ${loop.join(' → ')}`);
  return takeInOrder(count, edges);
}

/** Returns the nodes of one loop, each pointing at the next and the last at the first, or null. */
export function findLoop(count: number, edges: [number, number][]): number[] | null {
  const done = new Set(takeInOrder(count, edges));
  let node = Array.from({ length: count }, (_, index) => index).find((index) => !done.has(index));
  // A node that could not be taken needs another such node, so walking back must reach a repeat.
  const trail: number[] = [];
  while (node !== undefined && !trail.includes(node)) {
    trail.push(node);
    node = edges.find(([from, to]) => to === node && !done.has(from))?.[0];
  }
  return node === undefined ? null : trail.slice(trail.indexOf(node)).reverse();
}

/** Takes the lowest node whose needs are all taken, again and again; loops are left out. */
function takeInOrder(count: number, edges: [number, number][]): number[] {
  const nodes = Array.from({ length: count }, (_, index) => index);
  const taken = new Set<number>();
  /** True for a node that is not taken yet and needs nothing that is missing. */
  const isReady = (node: number): boolean =>
    !taken.has(node) && edges.every(([from, to]) => to !== node || taken.has(from));
  let next = nodes.find(isReady);
  while (next !== undefined) {
    taken.add(next);
    next = nodes.find(isReady);
  }
  return [...taken];
}
