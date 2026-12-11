import { describe, expect, it } from 'vitest';
import { replaceExtension } from './file-name';

describe('replaceExtension', () => {
  it('replaces only the last extension', () => {
    expect(replaceExtension('my.photo.png', '.webp')).to.eql('my.photo.webp');
    expect(replaceExtension('report.PDF', '-rotated.pdf')).to.eql('report-rotated.pdf');
  });

  it('appends when there is no extension', () => {
    expect(replaceExtension('scan', '.pdf')).to.eql('scan.pdf');
  });
});
