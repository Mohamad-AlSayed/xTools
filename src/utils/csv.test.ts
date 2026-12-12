import { describe, expect, it } from 'vitest';
import { csvToRecords, parseCsv, toCsv, toTypedValue, transpose } from './csv';

describe('csv', () => {
  it('parses quoted cells with separators and line breaks', () => {
    expect(parseCsv('a,b\n"x, y","line1\nline2"').rows).toEqual([['a', 'b'], ['x, y', 'line1\nline2']]);
  });
  it('detects the separator', () => {
    expect(parseCsv('a;b\n1;2').delimiter).toBe(';');
  });
  it('reports an unclosed quote', () => {
    expect(() => parseCsv('a,b\n"x,1')).toThrow('not closed');
  });
  it('quotes cells that need it', () => {
    expect(toCsv([['a b', 'x,y', 'say "hi"']])).toBe('a b,"x,y","say ""hi"""');
  });
  it('types values', () => {
    expect([toTypedValue('42'), toTypedValue('-1.5'), toTypedValue('true'), toTypedValue('null'), toTypedValue('007'), toTypedValue('')]).toEqual([42, -1.5, true, null, '007', '']);
  });
  it('builds records from a header row', () => {
    expect(csvToRecords([['name', 'age'], ['Ann', '30'], ['Bob']], { header: true, typed: true })).toEqual([{ name: 'Ann', age: 30 }, { name: 'Bob', age: '' }]);
  });
  it('transposes ragged rows', () => {
    expect(transpose([['a', 'b', 'c'], ['1']])).toEqual([['a', '1'], ['b', ''], ['c', '']]);
  });
});

describe('csv tools', async () => {
  const { checkCsvRecords, csvToXml, insertColumn, swapColumns } = await import('./csv');
  it('converts to escaped XML', () => {
    expect(csvToXml([['first name', 'x'], ['A&B', '<1>']], 'rows', 'row')).toContain('<first_name>A&amp;B</first_name>\n    <x>&lt;1&gt;</x>');
  });
  it('reports incomplete rows', () => {
    const report = checkCsvRecords([['a', 'b'], ['1'], ['1', ''], ['1', '2', '3']], true);
    expect(report).toContain('Row 2: 1 missing field(s), b');
    expect(report).toContain('Row 3: empty b');
    expect(report).toContain('Row 4: 1 extra field(s)');
  });
  it('inserts and swaps columns', () => {
    expect(insertColumn([['a'], ['1']], 0, 'n', 'x')).toEqual([['n', 'a'], ['x', '1']]);
    expect(swapColumns([['a', 'b']], 0, 1)).toEqual([['b', 'a']]);
    expect(() => swapColumns([['a']], 0, 4)).toThrow('no column 5');
  });
});
