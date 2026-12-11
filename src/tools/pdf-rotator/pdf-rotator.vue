<script setup lang="ts">
import { rotatePdfPages } from './pdf-rotator.service';
import { unreadablePdfMessage, usePdfFile } from '@/composable/pdfFile';
import { replaceExtension } from '@/utils/file-name';

const { file, pageCount, ranges, selectedPages, status, result, error, run, reset, onFileUpload } = usePdfFile();
const angle = ref(90);
const angles = [
  { label: '90° left', value: 270 },
  { label: '180°', value: 180 },
  { label: '90° right', value: 90 },
];

function rotate(source: File) {
  return run(
    async () => ({
      data: await rotatePdfPages(source, selectedPages.value, angle.value),
      name: replaceExtension(source.name, '-rotated.pdf'),
      type: 'application/pdf',
    }),
    unreadablePdfMessage,
  );
}

watch([ranges, angle], reset);
</script>

<template>
  <PdfToolLayout
    label="Rotate pages" working-label="Rotating..." :disabled="!selectedPages.length"
    v-bind="{ file, pageCount, status, result, error }" @file-upload="onFileUpload" @run="rotate"
  >
    <c-buttons-select v-model:value="angle" label="Rotation" label-position="top" :options="angles" mb-4 />
    <PdfPagesInput v-model:value="ranges" label="Pages to rotate" :selected-count="selectedPages.length" :page-count="pageCount" />
  </PdfToolLayout>
</template>
