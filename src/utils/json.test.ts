import { describe, expect, it } from 'vitest';
import { describeJson, escapeJsonString, parseJson, parseLooseJson, sortJsonKeys, stringifyJson, unescapeJsonString } from './json';

describe('json', () => {
  it('locates parse errors', () => {
    expect(() => parseJson('{\n  "a": 1,\n}')).toThrow(/Invalid JSON at line 3, column 1/);
  });
  it('reads JavaScript objects', () => {
    expect(stringifyJson(parseLooseJson('{a: \'x\', b: [1,2,], // note\n}'), '0')).toBe('{"a":"x","b":[1,2]}');
  });
  it('sorts keys deeply', () => {
    expect(JSON.stringify(sortJsonKeys({ b: 1, a: [{ d: 1, c: 2 }] }))).toBe('{"a":[{"c":2,"d":1}],"b":1}');
    expect(Object.keys(sortJsonKeys({ a: 1, b: 2 }, true) as object)).toEqual(['b', 'a']);
  });
  it('describes', () => {
    expect(describeJson({ a: [1, 2] })).toBe('Valid JSON: an object with 1 key(s), 4 value(s) in total, nested 2 level(s) deep.');
  });
  it('escapes and unescapes', () => {
    const text = 'say "hi"\n\tend\\';
    expect(escapeJsonString(text)).toBe('say \\"hi\\"\\n\\tend\\\\');
    expect(unescapeJsonString(escapeJsonString(text))).toBe(text);
    expect(unescapeJsonString('"a\\u0041"')).toBe('aA');
    expect(() => unescapeJsonString('bad \\q')).toThrow('not a valid');
  });
});
