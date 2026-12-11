import { describe, expect, it } from 'vitest';
import { getAreaFromDrag, getCenteredArea, moveArea } from './image-cropper.service';

const bounds = { width: 400, height: 300 };

describe('image-cropper', () => {
  it('builds the area in any drag direction and stays inside the image', () => {
    expect(getAreaFromDrag({ x: 10, y: 20 }, { x: 110, y: 70 }, bounds)).to.eql({ x: 10, y: 20, width: 100, height: 50 });
    expect(getAreaFromDrag({ x: 110, y: 70 }, { x: 10, y: 20 }, bounds)).to.eql({ x: 10, y: 20, width: 100, height: 50 });
    expect(getAreaFromDrag({ x: 350, y: 250 }, { x: 900, y: 900 }, bounds)).to.eql({ x: 350, y: 250, width: 50, height: 50 });
  });

  it('keeps the ratio', () => {
    expect(getAreaFromDrag({ x: 0, y: 0 }, { x: 160, y: 10 }, bounds, 16 / 9)).to.eql({ x: 0, y: 0, width: 160, height: 90 });
    expect(getAreaFromDrag({ x: 0, y: 200 }, { x: 400, y: 300 }, bounds, 1)).to.eql({ x: 0, y: 200, width: 100, height: 100 });
  });

  it('moves the area without leaving the image', () => {
    expect(moveArea({ x: 10, y: 10, width: 100, height: 100 }, { x: 500, y: -50 }, bounds)).to.eql({ x: 300, y: 0, width: 100, height: 100 });
  });

  it('centers the largest area', () => {
    expect(getCenteredArea(bounds, 1)).to.eql({ x: 50, y: 0, width: 300, height: 300 });
    expect(getCenteredArea(bounds)).to.eql({ x: 0, y: 0, width: 400, height: 300 });
  });
});
