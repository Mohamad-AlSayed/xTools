import Papa from 'papaparse';

export const csvDelimiters = [
  { label: 'Detect automatically', value: '' },
  { label: 'Comma ( , )', value: ',' },
  { label: 'Semicolon ( ; )', value: ';' },
  { label: 'Tab', value: '\t' },
  { label: 'Pipe ( | )', value: '|' },
];

export const csvOutputDelimiters = csvDelimiters.slice(1);

export interface CsvTable {
  rows: string[][]
  delimiter: string
}

// Reads CSV text into rows of cells. Quoted cells may contain separators and line breaks.
export function parseCsv(text: string, delimiter = ''): CsvTable {
  const { data, errors, meta } = Papa.parse<string[]>(text.trim(), { delimiter, skipEmptyLines: 'greedy' });
  const quoteError = errors.find(error => error.type === 'Quotes');
  if (quoteError) {
    throw new Error(`Row ${(quoteError.row ?? 0) + 1}: a quoted value is not closed.`);
  }
  return { rows: data, delimiter: meta.delimiter };
}

export function toCsv(rows: unknown[][], delimiter = ','): string {
  return Papa.unparse(rows as string[][], { delimiter, newline: '\n' });
}

// Turns "42", "true" and "null" into their JSON values; other text stays a string.
export function toTypedValue(value: string): string | number | boolean | null {
  const trimmed = value.trim();
  if (trimmed === 'true' || trimmed === 'false') {
    return trimmed === 'true';
  }
  if (trimmed === 'null') {
    return null;
  }
  if (trimmed !== '' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(trimmed)) {
    return Number(trimmed);
  }
  return value;
}

export interface CsvRecordsOptions {
  header: boolean
  typed: boolean
}

// Rows as objects keyed by the header row, or as arrays without one.
export function csvToRecords(rows: string[][], { header, typed }: CsvRecordsOptions) {
  const value = (cell: string | undefined) => typed ? toTypedValue(cell ?? '') : (cell ?? '');
  if (!header) {
    return rows.map(row => row.map(value));
  }
  const [names = [], ...data] = rows;
  const keys = names.map((name, index) => name.trim() || `column${index + 1}`);
  return data.map(row => Object.fromEntries(keys.map((key, index) => [key, value(row[index])])));
}

export function transpose(rows: string[][]): string[][] {
  const width = Math.max(0, ...rows.map(row => row.length));
  return Array.from({ length: width }, (_, column) => rows.map(row => row[column] ?? ''));
}

const xmlEscapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escapeXml = (text: string) => text.replace(/[&<>"]/g, char => xmlEscapes[char]);

// A header name made usable as an XML element name.
function toElementName(name: string, index: number) {
  const cleaned = name.trim().replace(/[^\w.-]+/g, '_');
  return /^[A-Z_]/i.test(cleaned) ? cleaned : `column${index + 1}`;
}

export function csvToXml(rows: string[][], rootName: string, rowName: string): string {
  const [names = [], ...data] = rows;
  const keys = names.map(toElementName);
  const root = toElementName(rootName || 'rows', 0);
  const row = toElementName(rowName || 'row', 0);
  const body = data.map(cells => [
    `  <${row}>`,
    ...keys.map((key, index) => `    <${key}>${escapeXml(cells[index] ?? '')}</${key}>`),
    `  </${row}>`,
  ].join('\n'));
  return ['<?xml version="1.0" encoding="UTF-8"?>', `<${root}>`, ...body, `</${root}>`].join('\n');
}

// Lists the rows whose number of fields differs from the header, and optionally empty values.
export function checkCsvRecords(rows: string[][], reportEmptyValues: boolean): string {
  const [names = [], ...data] = rows;
  const problems: string[] = [];
  data.forEach((cells, index) => {
    const line = `Row ${index + 2}`;
    if (cells.length < names.length) {
      problems.push(`${line}: ${names.length - cells.length} missing field(s), ${names.slice(cells.length).join(', ')}`);
    }
    else if (cells.length > names.length) {
      problems.push(`${line}: ${cells.length - names.length} extra field(s)`);
    }
    if (reportEmptyValues) {
      const empty = cells.map((cell, column) => cell.trim() === '' ? names[column] ?? `column ${column + 1}` : '').filter(Boolean);
      if (empty.length) {
        problems.push(`${line}: empty ${empty.join(', ')}`);
      }
    }
  });
  const checked = `${data.length} row(s) checked against ${names.length} header field(s).`;
  return problems.length ? [checked, '', ...problems].join('\n') : `${checked}\nEvery row is complete.`;
}

export function insertColumn(rows: string[][], position: number, header: string, value: string): string[][] {
  return rows.map((cells, index) => {
    const copy = [...cells];
    const at = Math.min(Math.max(0, position), copy.length);
    copy.splice(at, 0, index === 0 && header !== '' ? header : value);
    return copy;
  });
}

export function swapColumns(rows: string[][], first: number, second: number): string[][] {
  const width = Math.max(0, ...rows.map(row => row.length));
  for (const column of [first, second]) {
    if (column < 0 || column >= width) {
      throw new Error(`There is no column ${column + 1}: the CSV has ${width} column(s).`);
    }
  }
  return rows.map((cells) => {
    const copy = [...cells];
    [copy[first], copy[second]] = [cells[second] ?? '', cells[first] ?? ''];
    return copy;
  });
}
