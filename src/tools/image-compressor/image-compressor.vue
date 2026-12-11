<script setup lang="ts">
import { useImageTool } from '@/composable/imageTool';
import { type ImageFormat, drawImage, fitWithin } from '@/utils/image';

const format = ref<ImageFormat>('webp');
const formats = [{ label: 'WebP', value: 'webp' }, { label: 'JPG', value: 'jpeg' }];
const quality = ref(75);
const maxSide = ref(Number.POSITIVE_INFINITY);
const maxSides = [
  { label: 'Original', value: Number.POSITIVE_INFINITY },
  { label: '2560 px', value: 2560 },
  { label: '1920 px', value: 1920 },
  { label: '1280 px', value: 1280 },
];

const { file, image, result, error, onFileUpload } = useImageTool({
  suffix: '-compressed',
  options: [format, quality, maxSide],
  process: (source) => {
    const { width, height } = fitWithin({ width: source.naturalWidth, height: source.naturalHeight }, maxSide.value);
    return { canvas: drawImage(source, width, height), format: format.value, quality: quality.value / 100 };
  },
});
</script>

<template>
  <ImageToolLayout v-bind="{ file, image, result, error }" @file-upload="onFileUpload">
    <div mb-4 flex flex-wrap gap-6>
      <c-buttons-select v-model:value="format" label="Format" label-position="top" :options="formats" />
      <c-buttons-select v-model:value="maxSide" label="Longest side" label-position="top" :options="maxSides" />
    </div>
    <div>Quality: {{ quality }}%</div>
    <n-slider v-model:value="quality" :min="5" :max="100" :step="5" />
  </ImageToolLayout>
</template>
