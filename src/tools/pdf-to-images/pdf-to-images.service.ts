import { zipSync } from 'fflate';
import type { FileJobOutput } from '@/composable/fileJob';
import { replaceExtension } from '@/utils/file-name';
import { type ImageFormat, canvasToBlob, createCanvas, imageFormats } from '@/utils/image';
import { withPdfDocument } from '@/utils/pdfjs';

const pointsPerInch = 72;

export async function convertPdfToImages({ file, pages, format, dpi, onProgress }: {
  file: File
  pages: number[]
  format: ImageFormat
  dpi: number
  onProgress?: (convertedPages: number) => void
}): Promise<FileJobOutput> {
  const { extension, type } = imageFormats[format];

  const images = await withPdfDocument(file, async (pdf) => {
    const rendered: Record<string, Uint8Array> = {};
    for (const [index, pageNumber] of pages.entries()) {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: dpi / pointsPerInch });
      const { canvas, context } = createCanvas(viewport.width, viewport.height);
      await page.render({ canvasContext: context, viewport }).promise;
      const blob = await canvasToBlob(canvas, format);
      rendered[replaceExtension(file.name, `-${pageNumber}.${extension}`)] = new Uint8Array(await blob.arrayBuffer());
      page.cleanup();
      onProgress?.(index + 1);
    }
    return rendered;
  });

  return zipFiles(images, replaceExtension(file.name, '-images.zip'), type);
}

// A single file is returned as is, several ones as a ZIP archive.
export function zipFiles(files: Record<string, Uint8Array>, zipName: string, type: string): FileJobOutput {
  const names = Object.keys(files);
  if (names.length === 1) {
    return { data: files[names[0]], name: names[0], type };
  }
  // The images are already compressed, so they are only stored.
  return { data: zipSync(files, { level: 0 }), name: zipName, type: 'application/zip' };
}
