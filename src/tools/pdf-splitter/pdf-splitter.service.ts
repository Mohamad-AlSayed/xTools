import { PDFDocument } from 'pdf-lib';

// Adapted from omni-tools (MIT, https://github.com/iib0011/omni-tools)
export function parsePageRanges(ranges: string, totalPages: number): number[] {
  if (!ranges.trim()) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = new Set<number>();
  for (const part of ranges.split(',').map(p => p.trim()).filter(Boolean)) {
    const [startRaw, endRaw] = part.split('-').map(p => p.trim());
    const start = Number.parseInt(startRaw, 10);
    const end = endRaw === undefined ? start : (endRaw === '' ? totalPages : Number.parseInt(endRaw, 10));
    if (Number.isNaN(start) || Number.isNaN(end)) {
      continue;
    }
    for (let page = Math.max(1, Math.min(start, end)); page <= Math.min(totalPages, Math.max(start, end)); page++) {
      pages.add(page);
    }
  }

  return [...pages].sort((a, b) => a - b);
}

export async function getPdfPageCount(file: File): Promise<number> {
  const pdf = await PDFDocument.load(await file.arrayBuffer());
  return pdf.getPageCount();
}

export async function extractPdfPages(file: File, pages: number[]): Promise<Uint8Array> {
  const source = await PDFDocument.load(await file.arrayBuffer());
  const target = await PDFDocument.create();
  const copied = await target.copyPages(source, pages.map(page => page - 1));
  copied.forEach(page => target.addPage(page));
  return target.save();
}
