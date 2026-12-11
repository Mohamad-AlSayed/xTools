// @vitest-environment node
import { PDFDocument, degrees } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { rotatePdfPages } from './pdf-rotator.service';

describe('pdf-rotator', () => {
  it('adds the angle to the selected pages only', async () => {
    const source = await PDFDocument.create();
    source.addPage();
    source.addPage().setRotation(degrees(270));
    source.addPage();
    const bytes = await source.save();
    const file = { arrayBuffer: async () => bytes.slice().buffer } as File;

    const rotated = await PDFDocument.load(await rotatePdfPages(file, [1, 2], 90));

    expect(rotated.getPages().map(page => page.getRotation().angle)).to.eql([90, 0, 0]);
  });
});
