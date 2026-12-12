import GhostscriptWorker from './ghostscript.worker?worker';
import { getVendorUrl } from '@/utils/vendor';

export type CompressionQuality = 'screen' | 'ebook' | 'printer';

// A new worker per file: Ghostscript runs once per instance.
export async function compressPdf(file: File, quality: CompressionQuality): Promise<Uint8Array> {
  const input = new Uint8Array(await file.arrayBuffer());
  const worker = new GhostscriptWorker();
  try {
    return await new Promise((resolve, reject) => {
      worker.addEventListener('message', ({ data }) => data.error ? reject(new Error(data.error)) : resolve(data.output));
      worker.addEventListener('error', event => reject(new Error(event.message)));
      worker.postMessage({ input, quality, ghostscriptUrl: getVendorUrl('ghostscript') }, [input.buffer]);
    });
  }
  finally {
    worker.terminate();
  }
}
