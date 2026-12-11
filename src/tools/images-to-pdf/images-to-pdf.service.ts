import { PDFDocument } from '@cantoo/pdf-lib';
import { canvasToBlob, drawImage, loadImage } from '@/utils/image';

export type PageSize = 'image' | 'a4' | 'letter';

const pageSizes = { a4: [595.28, 841.89], letter: [612, 792] };
const pointsPerPixel = 72 / 96;

// Where an image goes on its page, in points. Fixed pages turn to match the image.
export function getPageLayout(size: { width: number; height: number }, pageSize: PageSize, margin: number) {
  if (pageSize === 'image') {
    const width = size.width * pointsPerPixel;
    const height = size.height * pointsPerPixel;
    const page: [number, number] = [width + 2 * margin, height + 2 * margin];
    return { page, image: { x: margin, y: margin, width, height } };
  }

  const [shortSide, longSide] = pageSizes[pageSize];
  const page: [number, number] = size.width > size.height ? [longSide, shortSide] : [shortSide, longSide];
  const scale = Math.min((page[0] - 2 * margin) / size.width, (page[1] - 2 * margin) / size.height);
  const width = size.width * scale;
  const height = size.height * scale;
  return { page, image: { x: (page[0] - width) / 2, y: (page[1] - height) / 2, width, height } };
}

export async function convertImagesToPdf(files: File[], pageSize: PageSize, margin: number): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();

  for (const file of files) {
    // Drawing on a canvas applies the photo orientation and accepts every format the browser can show.
    const canvas = drawImage(await loadImage(file));
    const isPhoto = file.type === 'image/jpeg';
    const blob = await canvasToBlob(canvas, isPhoto ? 'jpeg' : 'png');
    const bytes = await blob.arrayBuffer();
    const image = isPhoto ? await pdf.embedJpg(bytes) : await pdf.embedPng(bytes);
    const layout = getPageLayout(canvas, pageSize, margin);
    pdf.addPage(layout.page).drawImage(image, layout.image);
  }

  return pdf.save();
}
