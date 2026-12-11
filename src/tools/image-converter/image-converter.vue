<script setup lang="ts">
import { useImageTool } from '@/composable/imageTool';
import { type ImageFormat, drawImage, imageFormatOptions } from '@/utils/image';

const format = ref<ImageFormat>('png');
const quality = ref(90);

const { file, image, result, error, onFileUpload } = useImageTool({
  options: [format, quality],
  process: source => ({ canvas: drawImage(source), format: format.value, quality: quality.value / 100 }),
});
</script>

<template>
  <ImageToolLayout v-bind="{ file, image, result, error }" @file-upload="onFileUpload">
    <c-buttons-select v-model:value="format" label="Convert to" label-position="top" :options="imageFormatOptions" />
    <div v-if="format !== 'png'" mt-4>
      <div>Quality: {{ quality }}%</div>
      <n-slider v-model:value="quality" :min="5" :max="100" :step="5" />
    </div>
  </ImageToolLayout>
</template>
