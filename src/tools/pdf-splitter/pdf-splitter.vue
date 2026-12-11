<script setup lang="ts">
import { extractPdfPages } from './pdf-splitter.service';
import { unreadablePdfMessage, usePdfFile } from '@/composable/pdfFile';
import { replaceExtension } from '@/utils/file-name';

const { file, pageCount, ranges, selectedPages, status, result, error, run, reset, onFileUpload } = usePdfFile();

function extract(source: File) {
  return run(
    async () => ({
      data: await extractPdfPages(source, selectedPages.value),
      name: replaceExtension(source.name, '-pages.pdf'),
      type: 'application/pdf',
    }),
    unreadablePdfMessage,
  );
}

watch(ranges, reset);
</script>

<template>
  <PdfToolLayout
    label="Extract pages" working-label="Extracting..." :disabled="!selectedPages.length"
    v-bind="{ file, pageCount, status, result, error }" @file-upload="onFileUpload" @run="extract"
  >
    <PdfPagesInput v-model:value="ranges" label="Pages to keep" :selected-count="selectedPages.length" :page-count="pageCount" />
  </PdfToolLayout>
</template>
