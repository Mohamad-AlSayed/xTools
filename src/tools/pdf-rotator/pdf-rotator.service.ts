import { PDFDocument, degrees } from '@cantoo/pdf-lib';

// Pages are 1-based. The angle is added to the rotation a page already has.
export async function rotatePdfPages(file: File, pages: number[], angle: number): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(await file.arrayBuffer());
  for (const pageNumber of pages) {
    const page = pdf.getPage(pageNumber - 1);
    page.setRotation(degrees((page.getRotation().angle + angle + 360) % 360));
  }
  return pdf.save();
}
