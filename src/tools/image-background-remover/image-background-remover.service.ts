import { removeBackground as removeImageBackground } from '@imgly/background-removal';
import { getVendorUrl } from '@/utils/vendor';

// The percentage is known while the model downloads, not while it runs.
export async function removeBackground(image: File, onProgress: (step: string, percent?: number) => void): Promise<Blob> {
  return removeImageBackground(image, {
    publicPath: getVendorUrl('backgroundRemoval'),
    model: 'medium',
    output: { format: 'image/png' },
    progress: (key, current, total) => {
      if (key.startsWith('fetch:')) {
        onProgress('Downloading the AI model (first time only)', total ? Math.round(current / total * 100) : 0);
      }
      else {
        onProgress('Removing the background');
      }
    },
  });
}
