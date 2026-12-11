<script setup lang="ts">
import { type CropArea, cropImage, getAreaFromDrag, getCenteredArea, moveArea } from './image-cropper.service';
import { useImageTool } from '@/composable/imageTool';
import { getOutputFormat } from '@/utils/image';

const freeRatio = 0;
const ratio = ref(freeRatio);
const ratios = [
  { label: 'Free', value: freeRatio },
  { label: '1:1', value: 1 },
  { label: '4:3', value: 4 / 3 },
  { label: '3:2', value: 3 / 2 },
  { label: '16:9', value: 16 / 9 },
  { label: '9:16', value: 9 / 16 },
];
const area = ref<CropArea>({ x: 0, y: 0, width: 1, height: 1 });

const { file, image, result, error, onFileUpload } = useImageTool({
  suffix: '-cropped',
  options: [area],
  process: (source, sourceFile) => ({ canvas: cropImage(source, area.value), format: getOutputFormat(sourceFile) }),
});

const imageUrl = useObjectUrl(file);
const bounds = computed(() => ({ width: image.value?.naturalWidth ?? 1, height: image.value?.naturalHeight ?? 1 }));
const surface = ref<HTMLElement>();

const selectionStyle = computed(() => ({
  left: `${area.value.x / bounds.value.width * 100}%`,
  top: `${area.value.y / bounds.value.height * 100}%`,
  width: `${area.value.width / bounds.value.width * 100}%`,
  height: `${area.value.height / bounds.value.height * 100}%`,
}));

let drag: { start: { x: number; y: number }; movedArea?: CropArea } | undefined;

function toImagePoint(event: PointerEvent) {
  const rect = surface.value!.getBoundingClientRect();
  return {
    x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)) * bounds.value.width,
    y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)) * bounds.value.height,
  };
}

// Dragging inside a selection moves it, dragging anywhere else starts a new one.
function onPointerDown(event: PointerEvent) {
  const start = toImagePoint(event);
  const { x, y, width, height } = area.value;
  const isWholeImage = width === bounds.value.width && height === bounds.value.height;
  const isInside = start.x >= x && start.x <= x + width && start.y >= y && start.y <= y + height;
  drag = { start, movedArea: isInside && !isWholeImage ? area.value : undefined };
  surface.value!.setPointerCapture(event.pointerId);
}

function onPointerMove(event: PointerEvent) {
  if (!drag) {
    return;
  }
  const { start, movedArea } = drag;
  const point = toImagePoint(event);
  area.value = movedArea
    ? moveArea(movedArea, { x: point.x - start.x, y: point.y - start.y }, bounds.value)
    : getAreaFromDrag(start, point, bounds.value, ratio.value || undefined);
}

function stopDrag() {
  drag = undefined;
}

function selectAll() {
  area.value = getCenteredArea(bounds.value, ratio.value || undefined);
}

watch([image, ratio], selectAll);
</script>

<template>
  <ImageToolLayout v-bind="{ file, image, result, error }" :show-preview="false" @file-upload="onFileUpload">
    <c-buttons-select v-model:value="ratio" label="Proportions" label-position="top" :options="ratios" mb-4 />
    <div mb-4 flex items-center justify-between gap-2>
      <span op-60>Drag over the image to select, drag the selection to move it.</span>
      <c-button size="small" @click="selectAll">
        Reset
      </c-button>
    </div>
    <div flex justify-center>
      <div
        ref="surface" class="surface"
        @pointerdown.prevent="onPointerDown" @pointermove="onPointerMove" @pointerup="stopDrag" @pointercancel="stopDrag"
      >
        <img :src="imageUrl" alt="Image to crop" draggable="false" block max-h-450px max-w-full>
        <div class="selection" :style="selectionStyle" />
      </div>
    </div>
  </ImageToolLayout>
</template>

<style scoped lang="less">
.surface {
  position: relative;
  overflow: hidden;
  cursor: crosshair;
  user-select: none;
  touch-action: none;
}

.selection {
  position: absolute;
  cursor: move;
  outline: 2px solid #d4af60;
  outline-offset: -2px;
  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.6);
}
</style>
