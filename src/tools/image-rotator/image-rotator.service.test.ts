import { describe, expect, it } from 'vitest';
import { getRotatedSize } from './image-rotator.service';

describe('image-rotator', () => {
  it('computes the size of the rotated image', () => {
    expect(getRotatedSize(300, 200, 0)).to.eql({ width: 300, height: 200 });
    expect(getRotatedSize(300, 200, 90)).to.eql({ width: 200, height: 300 });
    expect(getRotatedSize(300, 200, -180)).to.eql({ width: 300, height: 200 });
    expect(getRotatedSize(100, 100, 45)).to.eql({ width: 141, height: 141 });
  });
});
