<script setup lang="ts">
import type { FileJobResult } from '@/composable/fileJob';
import { formatBytes } from '@/utils/convert';

const props = withDefaults(defineProps<{
  file?: File
  image?: HTMLImageElement
  result?: FileJobResult
  error?: string
  showPreview?: boolean
  showSizeChange?: boolean
}>(), {
  file: undefined,
  image: undefined,
  result: undefined,
  error: '',
  showPreview: true,
  showSizeChange: true,
});
defineEmits<{ (event: 'fileUpload', file: File): void }>();

// Keeps the last picture on screen while the next one is being made.
const preview = shallowRef<HTMLImageElement>();
watch(() => props.image, () => preview.value = undefined);
watch(() => props.result, async (result) => {
  if (!result) {
    return;
  }
  const next = new Image();
  next.src = result.url;
  await next.decode().catch(() => {});
  if (props.result === result) {
    preview.value = next;
  }
});

const sizeChange = computed(() => {
  if (!props.file || !props.result) {
    return '';
  }
  const percent = Math.round((props.result.size / props.file.size - 1) * 100);
  return percent === 0 ? 'same size' : `${Math.abs(percent)}% ${percent < 0 ? 'smaller' : 'larger'}`;
});
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <div mx-auto max-w-600px>
      <c-file-upload title="Drag and drop an image here, or click to select a file" accept="image/*" @file-upload="$emit('fileUpload', $event)" />

      <c-card v-if="file && image" mt-4>
        <div mb-4 flex gap-2>
          <span flex-1 truncate font-bold>{{ file.name }}</span>
          <span op-60>{{ image.naturalWidth }} × {{ image.naturalHeight }} · {{ formatBytes(file.size) }}</span>
        </div>

        <slot />

        <div v-if="preview && showPreview" mt-4 flex justify-center>
          <img :src="preview.src" alt="Result" class="checkerboard max-h-400px max-w-full rounded">
        </div>

        <div mt-4 min-h-34px flex flex-wrap items-center justify-center gap-3>
          <template v-if="result && preview">
            <span op-60>{{ preview.naturalWidth }} × {{ preview.naturalHeight }} · {{ formatBytes(result.size) }}<template v-if="showSizeChange"> · {{ sizeChange }}</template></span>
            <c-button type="primary" :href="result.url" :download="result.name">
              Download
            </c-button>
          </template>
        </div>
      </c-card>

      <c-alert v-if="error" mt-4>
        {{ error }}
      </c-alert>
    </div>
  </div>
</template>

<style scoped lang="less">
.checkerboard {
  background: repeating-conic-gradient(#2a2b27 0% 25%, #1e1f1b 0% 50%) 50% / 16px 16px;
}
</style>
