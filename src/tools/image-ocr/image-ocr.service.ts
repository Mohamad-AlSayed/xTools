import { createWorker } from 'tesseract.js';
import { getVendorUrl } from '@/utils/vendor';

export const ocrLanguages = [
  { label: 'English', value: 'eng' },
  { label: 'Arabic', value: 'ara' },
  { label: 'German', value: 'deu' },
  { label: 'French', value: 'fra' },
  { label: 'Spanish', value: 'spa' },
];

const lstmEngine = 1;

export async function recognizeText(image: File, languages: string[], onProgress: (status: string, progress: number) => void) {
  // A plain copy: reactive arrays cannot be sent to a worker.
  const worker = await createWorker([...languages], lstmEngine, {
    workerPath: getVendorUrl('tesseractWorker'),
    corePath: getVendorUrl('tesseractCore'),
    langPath: getVendorUrl('tesseractLanguages'),
    logger: ({ status, progress }) => onProgress(status, progress),
  });
  try {
    const { data } = await worker.recognize(image);
    return data.text.trim();
  }
  finally {
    await worker.terminate();
  }
}
