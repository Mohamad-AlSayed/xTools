<script setup lang="ts">
import { rotateImage } from './image-rotator.service';
import { useImageTool } from '@/composable/imageTool';
import { getOutputFormat } from '@/utils/image';

const angle = ref(0);
const flipX = ref(false);
const flipY = ref(false);

const { file, image, result, error, onFileUpload } = useImageTool({
  suffix: '-rotated',
  options: [angle, flipX, flipY],
  process: (source, sourceFile) => ({
    canvas: rotateImage(source, { angle: angle.value, flipX: flipX.value, flipY: flipY.value }),
    format: getOutputFormat(sourceFile),
  }),
});

// Stays within the slider range of -180 to 180.
function turn(degrees: number) {
  const turned = angle.value + degrees;
  angle.value = turned > 180 ? turned - 360 : turned < -180 ? turned + 360 : turned;
}

function resetOptions() {
  angle.value = 0;
  flipX.value = false;
  flipY.value = false;
}

watch(image, resetOptions);
</script>

<template>
  <ImageToolLayout v-bind="{ file, image, result, error }" @file-upload="onFileUpload">
    <div flex flex-wrap gap-2>
      <c-button @click="turn(-90)">
        <icon-mdi-rotate-left mr-2 /> 90° left
      </c-button>
      <c-button @click="turn(90)">
        <icon-mdi-rotate-right mr-2 /> 90° right
      </c-button>
      <c-button @click="flipX = !flipX">
        <icon-mdi-flip-horizontal mr-2 /> Flip horizontally
      </c-button>
      <c-button @click="flipY = !flipY">
        <icon-mdi-flip-vertical mr-2 /> Flip vertically
      </c-button>
    </div>
    <div mt-4 flex items-center justify-between>
      <span>Angle: {{ angle }}°</span>
      <c-button size="small" variant="text" @click="resetOptions">
        Reset
      </c-button>
    </div>
    <n-slider v-model:value="angle" :min="-180" :max="180" />
  </ImageToolLayout>
</template>
