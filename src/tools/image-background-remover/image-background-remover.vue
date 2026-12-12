<script setup lang="ts">
import { removeBackground } from './image-background-remover.service';
import { useFileJob } from '@/composable/fileJob';
import { replaceExtension } from '@/utils/file-name';
import { loadImage } from '@/utils/image';

const { result, error, run, fail, reset } = useFileJob();
const file = shallowRef<File>();
const image = shallowRef<HTMLImageElement>();
const progress = ref<{ step: string; percent?: number }>();

async function onFileUpload(uploaded: File) {
  reset();
  file.value = undefined;
  image.value = undefined;
  try {
    image.value = await loadImage(uploaded);
    file.value = uploaded;
  }
  catch {
    fail('This browser cannot read that image.');
    return;
  }
  progress.value = { step: 'Starting', percent: 0 };
  await run(
    async () => ({
      data: await removeBackground(uploaded, (step, percent) => progress.value = { step, percent }),
      name: replaceExtension(uploaded.name, '-no-background.png'),
      type: 'image/png',
    }),
    'The background could not be removed from this image.',
  );
  progress.value = undefined;
}
</script>

<template>
  <ImageToolLayout v-bind="{ file, image, result, error }" :show-size-change="false" @file-upload="onFileUpload">
    <div v-if="progress">
      <div mb-1 op-60>
        {{ progress.step }}...<template v-if="progress.percent !== undefined">
          {{ progress.percent }}%
        </template>
      </div>
      <n-progress type="line" :percentage="progress.percent ?? 100" :processing="progress.percent === undefined" :show-indicator="false" />
    </div>
    <div v-else op-60>
      The AI model (about 90 MB) is downloaded the first time it is used, then kept by your browser.
    </div>
  </ImageToolLayout>
</template>
