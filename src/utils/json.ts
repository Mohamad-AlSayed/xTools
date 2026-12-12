import JSON5 from 'json5';

// Where a parse error happened, as "line X, column Y", from the offset in the message.
function locate(text: string, message: string) {
  const lineColumn = /line (\d+) column (\d+)/i.exec(message);
  if (lineColumn) {
    return `line ${lineColumn[1]}, column ${lineColumn[2]}`;
  }
  const position = /position (\d+)/i.exec(message);
  if (!position) {
    return '';
  }
  const before = text.slice(0, Number(position[1])).split('\n');
  return `line ${before.length}, column ${before[before.length - 1].length + 1}`;
}

export function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  }
  catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const where = locate(text, message);
    const reason = message.replace(/^JSON\.parse: /, '').replace(/ (?:in JSON )?at position \d+.*$/, '');
    throw new Error(`Invalid JSON${where ? ` at ${where}` : ''}: ${reason}.`);
  }
}

// Accepts JavaScript object syntax too: unquoted keys, single quotes, comments, trailing commas.
export function parseLooseJson(text: string): unknown {
  try {
    return JSON5.parse(text);
  }
  catch (error) {
    throw new Error(`This is not a valid JavaScript object or array: ${error instanceof Error ? error.message.replace(/^JSON5: /, '') : error}`);
  }
}

export const jsonIndents = [
  { label: '2 spaces', value: '2' },
  { label: '4 spaces', value: '4' },
  { label: 'Tab', value: 'tab' },
  { label: 'None (one line)', value: '0' },
];

export function stringifyJson(value: unknown, indent: string) {
  return JSON.stringify(value, null, indent === 'tab' ? '\t' : Number(indent));
}

export function sortJsonKeys(value: unknown, descending = false): unknown {
  if (Array.isArray(value)) {
    return value.map(item => sortJsonKeys(item, descending));
  }
  if (value && typeof value === 'object') {
    const keys = Object.keys(value).sort((a, b) => a.localeCompare(b));
    if (descending) {
      keys.reverse();
    }
    return Object.fromEntries(keys.map(key => [key, sortJsonKeys((value as Record<string, unknown>)[key], descending)]));
  }
  return value;
}

export function describeJson(value: unknown): string {
  let depth = 0;
  let values = 0;
  const walk = (node: unknown, level: number) => {
    values++;
    depth = Math.max(depth, level);
    if (node && typeof node === 'object') {
      Object.values(node).forEach(child => walk(child, level + 1));
    }
  };
  walk(value, 0);
  const kind = Array.isArray(value) ? `an array of ${value.length} item(s)` : value === null ? 'null' : typeof value === 'object' ? `an object with ${Object.keys(value).length} key(s)` : `a ${typeof value}`;
  return `Valid JSON: ${kind}, ${values} value(s) in total, nested ${depth} level(s) deep.`;
}

// The text as the content of a JSON string, without the surrounding quotes.
export function escapeJsonString(text: string) {
  return JSON.stringify(text).slice(1, -1);
}

export function unescapeJsonString(text: string) {
  const trimmed = text.trim();
  const quoted = trimmed.length > 1 && trimmed.startsWith('"') && trimmed.endsWith('"') ? trimmed : `"${text}"`;
  try {
    return JSON.parse(quoted) as string;
  }
  catch {
    throw new Error('This is not a valid escaped JSON string. Check for unescaped quotes or a backslash before an unknown character.');
  }
}

export function checkXml(text: string): string {
  const document = new DOMParser().parseFromString(text, 'application/xml');
  const error = document.querySelector('parsererror');
  if (error) {
    throw new Error(`Invalid XML: ${(error.querySelector('div')?.textContent ?? error.textContent ?? '').trim()}`);
  }
  const elements = document.getElementsByTagName('*').length;
  return `Valid XML: root element <${document.documentElement.nodeName}>, ${elements} element(s) in total.`;
}
