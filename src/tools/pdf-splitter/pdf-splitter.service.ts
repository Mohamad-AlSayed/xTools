import { PDFDocument } from '@cantoo/pdf-lib';

export async function extractPdfPages(file: File, pages: number[]): Promise<Uint8Array> {
  const source = await PDFDocument.load(await file.arrayBuffer());
  const target = await PDFDocument.create();
  const copied = await target.copyPages(source, pages.map(page => page - 1));
  copied.forEach(page => target.addPage(page));
  return target.save();
}
