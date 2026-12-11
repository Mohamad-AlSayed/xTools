import { debouncedWatch } from '@vueuse/core';
import { type WatchSource, shallowRef } from 'vue';
import { useFileJob } from './fileJob';
import { replaceExtension } from '@/utils/file-name';
import { type ImageFormat, canvasToBlob, imageFormats, loadImage } from '@/utils/image';

export interface ImageToolOutput {
  canvas: HTMLCanvasElement
  format: ImageFormat
  quality?: number
}

// One selected image that is processed again whenever an option changes.
export function useImageTool({ suffix = '', options, process }: {
  suffix?: string
  options: WatchSource<unknown>[]
  process: (image: HTMLImageElement, file: File) => ImageToolOutput
}) {
  const job = useFileJob();
  const file = shallowRef<File>();
  const image = shallowRef<HTMLImageElement>();
  let uploadId = 0;

  function render() {
    const currentImage = image.value;
    const currentFile = file.value;
    if (!currentImage || !currentFile) {
      return;
    }
    job.run(async () => {
      const { canvas, format, quality } = process(currentImage, currentFile);
      const { extension, type } = imageFormats[format];
      return {
        data: await canvasToBlob(canvas, format, quality),
        name: replaceExtension(currentFile.name, `${suffix}.${extension}`),
        type,
      };
    }, err => err instanceof Error ? err.message : 'The image could not be processed.');
  }

  async function onFileUpload(uploaded: File) {
    const currentUpload = ++uploadId;
    job.reset();
    file.value = undefined;
    image.value = undefined;
    try {
      const loaded = await loadImage(uploaded);
      if (currentUpload === uploadId) {
        file.value = uploaded;
        image.value = loaded;
      }
    }
    catch {
      if (currentUpload === uploadId) {
        job.fail('This browser cannot read that image.');
      }
    }
  }

  debouncedWatch([image, ...options], render, { debounce: 200 });

  return { ...job, file, image, onFileUpload };
}
