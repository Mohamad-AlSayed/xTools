import { describe, expect, it } from 'vitest';
import { getPageLayout } from './images-to-pdf.service';

describe('images-to-pdf', () => {
  it('uses the image size for the page', () => {
    expect(getPageLayout({ width: 960, height: 480 }, 'image', 10)).to.eql({
      page: [740, 380],
      image: { x: 10, y: 10, width: 720, height: 360 },
    });
  });

  it('centers the image on a page turned to match it', () => {
    expect(getPageLayout({ width: 2000, height: 1000 }, 'letter', 36)).to.eql({
      page: [792, 612],
      image: { x: 36, y: 126, width: 720, height: 360 },
    });
  });
});
