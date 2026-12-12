import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import PdfWorker from 'pdfjs-dist/legacy/build/pdf.worker.mjs?worker';
import type { PDFDocumentProxy } from 'pdfjs-dist/legacy/build/pdf.mjs';

// Opens a PDF with PDF.js, runs the task and frees the document afterwards.
export async function withPdfDocument<T>(file: File, task: (pdf: PDFDocumentProxy) => Promise<T>): Promise<T> {
  GlobalWorkerOptions.workerPort ??= new PdfWorker();
  const loadingTask = getDocument({ data: await file.arrayBuffer(), isEvalSupported: false });
  try {
    return await task(await loadingTask.promise);
  }
  finally {
    await loadingTask.destroy();
  }
}
