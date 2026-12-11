// @vitest-environment node
import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { protectPdf } from './pdf-protector.service';

describe('pdf-protector', () => {
  it('produces a file that only opens with the password', async () => {
    const source = await PDFDocument.create();
    source.addPage();
    const bytes = await source.save();
    const file = { arrayBuffer: async () => bytes.slice().buffer } as File;

    const encrypted = await protectPdf(file, 'test-password');

    await expect(PDFDocument.load(encrypted)).rejects.toThrow();
    await expect(PDFDocument.load(encrypted, { password: 'wrong' })).rejects.toThrow();
    expect((await PDFDocument.load(encrypted, { password: 'test-password' })).getPageCount()).to.eql(1);
  });
});
