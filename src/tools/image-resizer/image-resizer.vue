<script setup lang="ts">
import { useImageTool } from '@/composable/imageTool';
import { drawImage, getOutputFormat } from '@/utils/image';

const maxSize = 16000;
const presets = [25, 50, 75, 100, 200];
const width = ref(1);
const height = ref(1);
const keepRatio = ref(true);

const { file, image, result, error, onFileUpload } = useImageTool({
  suffix: '-resized',
  options: [width, height],
  process: (source, sourceFile) => ({
    canvas: drawImage(source, width.value, height.value),
    format: getOutputFormat(sourceFile),
  }),
});

const ratio = computed(() => image.value ? image.value.naturalWidth / image.value.naturalHeight : 1);

function clampSize(value: number) {
  return Math.min(maxSize, Math.max(1, Math.round(value)));
}

function scaleTo(percent: number) {
  if (image.value) {
    width.value = clampSize(image.value.naturalWidth * percent / 100);
    height.value = clampSize(image.value.naturalHeight * percent / 100);
  }
}

function setWidth(value: number | null) {
  if (value) {
    width.value = value;
    height.value = keepRatio.value ? clampSize(value / ratio.value) : height.value;
  }
}

function setHeight(value: number | null) {
  if (value) {
    height.value = value;
    width.value = keepRatio.value ? clampSize(value * ratio.value) : width.value;
  }
}

watch(image, () => scaleTo(100));
watch(keepRatio, () => setWidth(width.value));
</script>

<template>
  <ImageToolLayout v-bind="{ file, image, result, error }" @file-upload="onFileUpload">
    <div flex flex-wrap items-end gap-4>
      <label>
        <div mb-1>Width</div>
        <n-input-number :value="width" :min="1" :max="maxSize" :precision="0" w-140px @update:value="setWidth" />
      </label>
      <label>
        <div mb-1>Height</div>
        <n-input-number :value="height" :min="1" :max="maxSize" :precision="0" w-140px @update:value="setHeight" />
      </label>
      <n-checkbox v-model:checked="keepRatio" mb-2>
        Keep proportions
      </n-checkbox>
    </div>
    <div mt-4 flex flex-wrap gap-2>
      <c-button v-for="percent of presets" :key="percent" size="small" @click="scaleTo(percent)">
        {{ percent }}%
      </c-button>
    </div>
  </ImageToolLayout>
</template>
