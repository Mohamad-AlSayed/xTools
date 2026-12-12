<script setup lang="ts">
import { extractPdfImages } from './pdf-image-extractor.service';
import { usePdfFile } from '@/composable/pdfFile';

const { file, pageCount, ranges, selectedPages, status, result, error, run, reset, onFileUpload } = usePdfFile();
const currentPage = ref(0);

function extract(source: File) {
  currentPage.value = 0;
  return run(
    () => extractPdfImages(source, selectedPages.value, page => currentPage.value = page),
    err => err instanceof Error && err.message.startsWith('No images') ? err.message : 'The images could not be extracted from this file.',
  );
}

watch(ranges, reset);
</script>

<template>
  <PdfToolLayout
    label="Extract images" :working-label="`Reading page ${currentPage}...`" :disabled="!selectedPages.length"
    v-bind="{ file, pageCount, status, result, error }" @file-upload="onFileUpload" @run="extract"
  >
    <PdfPagesInput v-model:value="ranges" label="Pages to search" :selected-count="selectedPages.length" :page-count="pageCount" />
  </PdfToolLayout>
</template>
