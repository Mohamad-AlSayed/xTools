import { OPS } from 'pdfjs-dist/legacy/build/pdf.mjs';
import type { PDFPageProxy } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { zipFiles } from '../pdf-to-images/pdf-to-images.service';
import { toRgba } from './pdf-image-pixels';
import type { FileJobOutput } from '@/composable/fileJob';
import { replaceExtension } from '@/utils/file-name';
import { canvasToBlob, createCanvas } from '@/utils/image';
import { withPdfDocument } from '@/utils/pdfjs';

interface PdfImage {
  width: number
  height: number
  kind?: number
  data?: Uint8ClampedArray
  bitmap?: ImageBitmap
}

const imageOperators = new Set([OPS.paintImageXObject, OPS.paintImageXObjectRepeat]);
const minimumSide = 16;

// Images can be shared by all pages ("g_" names) or belong to one page.
function getImage(page: PDFPageProxy, name: string): Promise<PdfImage> {
  const objects = name.startsWith('g_') ? page.commonObjs : page.objs;
  return new Promise(resolve => objects.get(name, resolve));
}

function drawPdfImage(image: PdfImage) {
  const { canvas, context } = createCanvas(image.width, image.height);
  if (image.bitmap) {
    context.drawImage(image.bitmap, 0, 0);
  }
  else if (image.data && image.kind) {
    const rgba = toRgba({ width: image.width, height: image.height, kind: image.kind, data: image.data });
    context.putImageData(new ImageData(rgba, image.width, image.height), 0, 0);
  }
  return canvas;
}

export async function extractPdfImages(file: File, pages: number[], onProgress?: (page: number) => void): Promise<FileJobOutput> {
  const images = await withPdfDocument(file, async (pdf) => {
    const found: Record<string, Uint8Array> = {};
    const seen = new Set<string>();
    for (const pageNumber of pages) {
      const page = await pdf.getPage(pageNumber);
      const { fnArray, argsArray } = await page.getOperatorList();
      let index = 0;
      for (const [position, operator] of fnArray.entries()) {
        const name: string = argsArray[position]?.[0];
        if (!imageOperators.has(operator) || typeof name !== 'string' || seen.has(name)) {
          continue;
        }
        seen.add(name);
        const image = await getImage(page, name);
        if (!image || Math.min(image.width, image.height) < minimumSide) {
          continue;
        }
        const blob = await canvasToBlob(drawPdfImage(image), 'png');
        found[replaceExtension(file.name, `-page${pageNumber}-${++index}.png`)] = new Uint8Array(await blob.arrayBuffer());
      }
      page.cleanup();
      onProgress?.(pageNumber);
    }
    return found;
  });

  if (!Object.keys(images).length) {
    throw new Error('No images were found on the selected pages.');
  }
  return zipFiles(images, replaceExtension(file.name, '-images.zip'), 'image/png');
}
