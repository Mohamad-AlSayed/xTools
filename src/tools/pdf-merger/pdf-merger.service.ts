import { PDFDocument } from '@cantoo/pdf-lib';

// Adapted from omni-tools (MIT, https://github.com/iib0011/omni-tools)
export async function mergePdfFiles(files: File[]): Promise<Uint8Array> {
  const merged = await PDFDocument.create();

  for (const file of files) {
    const source = await PDFDocument.load(await file.arrayBuffer());
    const pages = await merged.copyPages(source, source.getPageIndices());
    pages.forEach(page => merged.addPage(page));
  }

  return merged.save();
}
