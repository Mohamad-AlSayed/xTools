import { describe, expect, it } from 'vitest';
import { parsePageRanges } from './pdf-splitter.service';

describe('pdf-splitter', () => {
  describe('parsePageRanges', () => {
    it('returns every page for an empty selection', () => {
      expect(parsePageRanges('', 3)).to.eql([1, 2, 3]);
    });

    it('parses single pages and ranges, sorted and unique', () => {
      expect(parsePageRanges('5, 1-3, 2', 10)).to.eql([1, 2, 3, 5]);
    });

    it('accepts reversed and open-ended ranges', () => {
      expect(parsePageRanges('4-2', 10)).to.eql([2, 3, 4]);
      expect(parsePageRanges('8-', 10)).to.eql([8, 9, 10]);
    });

    it('ignores pages outside the document and invalid parts', () => {
      expect(parsePageRanges('0, 2, 99, abc, 9-12', 10)).to.eql([2, 9, 10]);
    });
  });
});
