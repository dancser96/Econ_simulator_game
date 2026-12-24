/** Tests the order variables are computed in, on small networks. */
import { expect, test } from 'vitest';
import { findLoop, orderVariables } from './dependencyOrder.ts';

test('a chain runs from the source on, whatever the numbering', () => {
  const edges: [number, number][] = [
    [2, 1],
    [1, 0],
  ];
  expect(orderVariables(3, edges)).toEqual([2, 1, 0]);
  expect(findLoop(3, edges)).toBeNull();
});

test('a diamond puts both middle nodes between its ends', () => {
  const edges: [number, number][] = [
    [3, 1],
    [3, 2],
    [1, 0],
    [2, 0],
  ];
  expect(orderVariables(4, edges)).toEqual([3, 1, 2, 0]);
});

test('ties go to the lower number, whatever the order of the edges', () => {
  expect(orderVariables(4, [])).toEqual([0, 1, 2, 3]);
  expect(orderVariables(4, [[3, 0]])).toEqual([1, 2, 3, 0]);
  const edges: [number, number][] = [
    [0, 3],
    [2, 1],
  ];
  expect(orderVariables(4, edges)).toEqual(orderVariables(4, edges.toReversed()));
});

test('a loop is found in the direction of its edges, without the nodes around it', () => {
  // 0 leads into the loop 1 → 2 → 3 → 1, and 4 hangs off it.
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 1],
    [3, 4],
  ];
  const loop = findLoop(5, edges) ?? [];
  expect(loop.toSorted()).toEqual([1, 2, 3]);
  loop.forEach((node, i) => expect(edges).toContainEqual([node, loop[(i + 1) % loop.length]]));
  expect(() => orderVariables(5, edges)).toThrow('loop');
});

test('a node that points at itself is a loop', () => {
  expect(findLoop(2, [[1, 1]])).toEqual([1]);
});
