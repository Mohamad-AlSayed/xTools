import { zipSync } from 'fflate';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import PdfWorker from 'pdfjs-dist/legacy/build/pdf.worker.mjs?worker';
import type { FileJobOutput } from '@/composable/fileJob';
import { replaceExtension } from '@/utils/file-name';
import { type ImageFormat, canvasToBlob, createCanvas, imageFormats } from '@/utils/image';

const pointsPerInch = 72;

export async function convertPdfToImages({ file, pages, format, dpi, onProgress }: {
  file: File
  pages: number[]
  format: ImageFormat
  dpi: number
  onProgress?: (convertedPages: number) => void
}): Promise<FileJobOutput> {
  GlobalWorkerOptions.workerPort ??= new PdfWorker();
  const { extension, type } = imageFormats[format];
  const loadingTask = getDocument({ data: await file.arrayBuffer(), isEvalSupported: false });

  try {
    const pdf = await loadingTask.promise;
    const images: Record<string, Uint8Array> = {};

    for (const [index, pageNumber] of pages.entries()) {
      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale: dpi / pointsPerInch });
      const { canvas, context } = createCanvas(viewport.width, viewport.height);
      await page.render({ canvasContext: context, viewport }).promise;
      const blob = await canvasToBlob(canvas, format);
      images[replaceExtension(file.name, `-${pageNumber}.${extension}`)] = new Uint8Array(await blob.arrayBuffer());
      page.cleanup();
      onProgress?.(index + 1);
    }

    const names = Object.keys(images);
    if (names.length === 1) {
      return { data: images[names[0]], name: names[0], type };
    }
    // The images are already compressed, so they are only stored.
    return { data: zipSync(images, { level: 0 }), name: replaceExtension(file.name, '-images.zip'), type: 'application/zip' };
  }
  finally {
    await loadingTask.destroy();
  }
}
