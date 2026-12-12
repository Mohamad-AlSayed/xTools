<script setup lang="ts">
import { type CompressionQuality, compressPdf } from './pdf-compressor.service';
import { usePdfFile } from '@/composable/pdfFile';
import { formatBytes } from '@/utils/convert';
import { replaceExtension } from '@/utils/file-name';

const { file, pageCount, status, result, error, run, reset, onFileUpload } = usePdfFile();
const quality = ref<CompressionQuality>('ebook');
const qualities = [
  { label: 'Smallest', value: 'screen', tooltip: 'Images at 72 DPI, for viewing on screen' },
  { label: 'Balanced', value: 'ebook', tooltip: 'Images at 150 DPI, good for most documents' },
  { label: 'High quality', value: 'printer', tooltip: 'Images at 300 DPI, for printing' },
];

const sizeChange = computed(() => {
  if (!file.value || !result.value) {
    return '';
  }
  const saved = 1 - result.value.size / file.value.size;
  return saved > 0
    ? `${Math.round(saved * 100)}% smaller (${formatBytes(file.value.size)} → ${formatBytes(result.value.size)})`
    : 'This file is already compressed: the result is not smaller, keep the original.';
});

function compress(source: File) {
  return run(
    async () => ({
      data: await compressPdf(source, quality.value),
      name: replaceExtension(source.name, '-compressed.pdf'),
      type: 'application/pdf',
    }),
    'This file could not be compressed.',
  );
}

watch(quality, reset);
</script>

<template>
  <PdfToolLayout
    label="Compress PDF" working-label="Compressing, this can take a while..."
    v-bind="{ file, pageCount, status, result, error }" @file-upload="onFileUpload" @run="compress"
  >
    <c-buttons-select v-model:value="quality" label="Compression" label-position="top" :options="qualities" />
    <div mt-3 op-60>
      The compression engine (about 16 MB) is downloaded the first time it is used.
    </div>
    <div v-if="sizeChange" mt-3 text-center>
      {{ sizeChange }}
    </div>
  </PdfToolLayout>
</template>
