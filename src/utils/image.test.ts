import { describe, expect, it } from 'vitest';
import { fitWithin, getOutputFormat } from './image';

describe('image utils', () => {
  it('fits an image within the longest side without enlarging it', () => {
    expect(fitWithin({ width: 4000, height: 3000 }, 2000)).to.eql({ width: 2000, height: 1500 });
    expect(fitWithin({ width: 800, height: 600 }, 2000)).to.eql({ width: 800, height: 600 });
    expect(fitWithin({ width: 5000, height: 1 }, 100)).to.eql({ width: 100, height: 1 });
  });

  it('keeps writable formats and falls back to PNG', () => {
    expect(getOutputFormat({ type: 'image/jpeg' } as File)).to.eql('jpeg');
    expect(getOutputFormat({ type: 'image/svg+xml' } as File)).to.eql('png');
  });
});
