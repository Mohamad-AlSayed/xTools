<script setup lang="ts">
import { type WatermarkPosition, addWatermark } from './image-watermark.service';
import { useImageTool } from '@/composable/imageTool';
import { getOutputFormat } from '@/utils/image';

const text = ref('© xTools');
const position = ref<WatermarkPosition>('repeat');
const positions = [
  { label: 'Repeat', value: 'repeat' },
  { label: 'Center', value: 'center' },
  { label: 'Bottom left', value: 'bottom-left' },
  { label: 'Bottom right', value: 'bottom-right' },
];
const color = ref('#FFFFFF');
const opacity = ref(35);
const size = ref(4);

const { file, image, result, error, onFileUpload } = useImageTool({
  suffix: '-watermarked',
  options: [text, position, color, opacity, size],
  process: (source, sourceFile) => ({
    canvas: addWatermark(source, {
      text: text.value,
      position: position.value,
      color: color.value,
      opacity: opacity.value,
      size: size.value,
    }),
    format: getOutputFormat(sourceFile),
  }),
});
</script>

<template>
  <ImageToolLayout v-bind="{ file, image, result, error }" @file-upload="onFileUpload">
    <c-input-text v-model:value="text" label="Text" placeholder="Watermark text" raw-text mb-4 />
    <c-buttons-select v-model:value="position" label="Position" label-position="top" :options="positions" mb-4 />
    <div grid grid-cols-1 gap-4 sm:grid-cols-3>
      <div>
        <div mb-1>
          Color
        </div>
        <n-color-picker v-model:value="color" :modes="['hex']" :show-alpha="false" />
      </div>
      <div>
        <div mb-1>
          Opacity: {{ opacity }}%
        </div>
        <n-slider v-model:value="opacity" :min="5" :max="100" :step="5" />
      </div>
      <div>
        <div mb-1>
          Size: {{ size }}%
        </div>
        <n-slider v-model:value="size" :min="1" :max="20" />
      </div>
    </div>
  </ImageToolLayout>
</template>
