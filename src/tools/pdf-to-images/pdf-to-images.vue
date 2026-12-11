<script setup lang="ts">
import { convertPdfToImages } from './pdf-to-images.service';
import { usePdfFile } from '@/composable/pdfFile';
import type { ImageFormat } from '@/utils/image';

const { file, pageCount, ranges, selectedPages, status, result, error, run, reset, onFileUpload } = usePdfFile();
const format = ref<ImageFormat>('png');
const formats = [{ label: 'PNG', value: 'png' }, { label: 'JPG', value: 'jpeg' }];
const dpi = ref(150);
const resolutions = [
  { label: 'Screen', value: 96, tooltip: '96 DPI' },
  { label: 'Standard', value: 150, tooltip: '150 DPI' },
  { label: 'Print', value: 300, tooltip: '300 DPI' },
];
const convertedPages = ref(0);

function convert(source: File) {
  convertedPages.value = 0;
  return run(
    () => convertPdfToImages({
      file: source,
      pages: selectedPages.value,
      format: format.value,
      dpi: dpi.value,
      onProgress: count => convertedPages.value = count,
    }),
    'The pages could not be converted. Try a lower resolution or fewer pages.',
  );
}

watch([ranges, format, dpi], reset);
</script>

<template>
  <PdfToolLayout
    label="Convert to images" :working-label="`Converting ${convertedPages} / ${selectedPages.length}...`" :disabled="!selectedPages.length"
    v-bind="{ file, pageCount, status, result, error }" @file-upload="onFileUpload" @run="convert"
  >
    <div mb-4 flex flex-wrap gap-6>
      <c-buttons-select v-model:value="format" label="Format" label-position="top" :options="formats" />
      <c-buttons-select v-model:value="dpi" label="Resolution" label-position="top" :options="resolutions" />
    </div>
    <PdfPagesInput v-model:value="ranges" label="Pages to convert" :selected-count="selectedPages.length" :page-count="pageCount" />
  </PdfToolLayout>
</template>
