import { describe, expect, it } from 'vitest';
import { imageKinds, toRgba } from './pdf-image-pixels';

describe('pdf-image-extractor', () => {
  it('expands RGB pixels', () => {
    const data = new Uint8ClampedArray([255, 0, 0, 0, 0, 255]);
    expect([...toRgba({ width: 2, height: 1, kind: imageKinds.rgb, data })]).to.eql([255, 0, 0, 255, 0, 0, 255, 255]);
  });

  it('expands 1 bit pixels with padded rows', () => {
    // 2 x 2 pixels: rows are "10" and "01", each padded to one byte.
    const data = new Uint8ClampedArray([0b10000000, 0b01000000]);
    const pixels = toRgba({ width: 2, height: 2, kind: imageKinds.grayscale1Bit, data });
    expect([...pixels].filter((_, i) => i % 4 === 0)).to.eql([255, 0, 0, 255]);
  });
});
