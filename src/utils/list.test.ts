import { describe, expect, it } from 'vitest';
import { findUniqueItems, groupList, joinList, rankByFrequency, removeDuplicates, repeatList, rotateList, shuffleList, sortList, splitList, truncateList, unwrapItem } from './list';

describe('list', () => {
  it('splits and joins', () => {
    expect(splitList(' a \r\n\nb\n', '\n')).toEqual(['a', 'b']);
    expect(joinList(['a', 'b'], ',')).toBe('a, b');
  });
  it('sorts', () => {
    expect(sortList(['item10', 'Item2', 'b'], 'alphabetical', false, false)).toEqual(['b', 'Item2', 'item10']);
    expect(sortList(['10', '9', '1.5'], 'numeric', true, false)).toEqual(['10', '9', '1.5']);
    expect(sortList(['ccc', 'a', 'bb'], 'length', false, false)).toEqual(['a', 'bb', 'ccc']);
  });
  it('shuffles without losing items', () => {
    expect(shuffleList(['a', 'b', 'c'], () => 0)).toEqual(['b', 'c', 'a']);
  });
  it('counts', () => {
    expect(removeDuplicates(['a', 'A', 'b'], false)).toEqual(['a', 'b']);
    expect(findUniqueItems(['a', 'A', 'b'], true)).toEqual(['a', 'A', 'b']);
    expect(findUniqueItems(['a', 'A', 'b'], false)).toEqual(['b']);
    expect(rankByFrequency(['x', 'y', 'y'], true)).toEqual(['y (2)', 'x (1)']);
  });
  it('groups, rotates and truncates', () => {
    expect(groupList(['1', '2', '3'], 2)).toEqual([['1', '2'], ['3']]);
    expect(rotateList(['1', '2', '3'], 1, false)).toEqual(['2', '3', '1']);
    expect(rotateList(['1', '2', '3'], 4, true)).toEqual(['3', '1', '2']);
    expect(truncateList(['1', '2', '3'], 2, true)).toEqual(['2', '3']);
  });
  it('unwraps and repeats', () => {
    expect(unwrapItem('"a"', '"', '"')).toBe('a');
    expect(unwrapItem('"', '"', '"')).toBe('');
    expect(repeatList(['a', 'b'], 2, false)).toEqual(['a', 'b', 'a', 'b']);
    expect(repeatList(['a', 'b'], 2, true)).toEqual(['a', 'a', 'b', 'b']);
  });
});
