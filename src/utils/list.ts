export const listSeparators = [
  { label: 'New line', value: '\n' },
  { label: 'Comma ( , )', value: ',' },
  { label: 'Semicolon ( ; )', value: ';' },
  { label: 'Space', value: ' ' },
  { label: 'Tab', value: '\t' },
  { label: 'Pipe ( | )', value: '|' },
];

// Items of a list, trimmed, without empty ones.
export function splitList(text: string, separator: string): string[] {
  return text.split(separator === '\n' ? /\r?\n/ : separator).map(item => item.trim()).filter(item => item !== '');
}

// Joins with the separator, and a space after punctuation separators for readability.
export function joinList(items: string[], separator: string): string {
  return items.join([',', ';', '|'].includes(separator) ? `${separator} ` : separator);
}

export type ListSortMode = 'alphabetical' | 'numeric' | 'length';

export function sortList(items: string[], mode: ListSortMode, descending: boolean, caseSensitive: boolean): string[] {
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: caseSensitive ? 'variant' : 'base' });
  const compare = {
    alphabetical: (a: string, b: string) => collator.compare(a, b),
    numeric: (a: string, b: string) => (Number.parseFloat(a) || 0) - (Number.parseFloat(b) || 0) || collator.compare(a, b),
    length: (a: string, b: string) => a.length - b.length || collator.compare(a, b),
  }[mode];
  const sorted = [...items].sort(compare);
  return descending ? sorted.reverse() : sorted;
}

export function shuffleList(items: string[], random = Math.random): string[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

const keyOf = (item: string, caseSensitive: boolean) => caseSensitive ? item : item.toLowerCase();

export function countItems(items: string[], caseSensitive: boolean) {
  const counts = new Map<string, { item: string; count: number }>();
  for (const item of items) {
    const key = keyOf(item, caseSensitive);
    const entry = counts.get(key);
    if (entry) {
      entry.count++;
    }
    else {
      counts.set(key, { item, count: 1 });
    }
  }
  return [...counts.values()];
}

export function removeDuplicates(items: string[], caseSensitive: boolean): string[] {
  return countItems(items, caseSensitive).map(({ item }) => item);
}

export function findUniqueItems(items: string[], caseSensitive: boolean): string[] {
  return countItems(items, caseSensitive).filter(({ count }) => count === 1).map(({ item }) => item);
}

export function rankByFrequency(items: string[], caseSensitive: boolean): string[] {
  return countItems(items, caseSensitive)
    .sort((a, b) => b.count - a.count)
    .map(({ item, count }) => `${item} (${count})`);
}

export function groupList(items: string[], size: number): string[][] {
  const groups: string[][] = [];
  for (let index = 0; index < items.length; index += Math.max(1, size)) {
    groups.push(items.slice(index, index + Math.max(1, size)));
  }
  return groups;
}

export function rotateList(items: string[], steps: number, toRight: boolean): string[] {
  if (items.length === 0) {
    return items;
  }
  const shift = ((toRight ? -steps : steps) % items.length + items.length) % items.length;
  return [...items.slice(shift), ...items.slice(0, shift)];
}

export function truncateList(items: string[], count: number, fromEnd: boolean): string[] {
  return fromEnd ? items.slice(Math.max(0, items.length - count)) : items.slice(0, Math.max(0, count));
}

export function unwrapItem(item: string, prefix: string, suffix: string): string {
  const start = prefix && item.startsWith(prefix) ? prefix.length : 0;
  const end = suffix && item.endsWith(suffix) && item.length - suffix.length >= start ? item.length - suffix.length : item.length;
  return item.slice(start, end);
}

export function repeatList(items: string[], times: number, interleave: boolean): string[] {
  const count = Math.max(0, times);
  return interleave ? items.flatMap(item => Array.from({ length: count }, () => item)) : Array.from({ length: count }, () => items).flat();
}
