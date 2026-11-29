import { describe, expect, it } from 'vitest';
import { pickRandom } from './random';

describe('pickRandom', () => {
  const items = Array.from({ length: 20 }, (_, index) => index);

  it('returns the requested number of distinct items from the source', () => {
    const result = pickRandom(items, 11);

    expect(result).toHaveLength(11);
    expect(new Set(result).size).toBe(11);
    result.forEach((item) => expect(items).toContain(item));
  });

  it('shuffles using the provided random source and keeps the input intact', () => {
    const copy = [...items];
    expect(pickRandom(items, 3, () => 0.9999)).toEqual([19, 0, 1]);
    expect(pickRandom(items, 3, () => 0)).toEqual([0, 1, 2]);
    expect(items).toEqual(copy);
  });

  it('never returns more items than available', () => {
    expect(pickRandom([1, 2], 5)).toHaveLength(2);
    expect(pickRandom([1, 2], -1)).toEqual([]);
  });
});
