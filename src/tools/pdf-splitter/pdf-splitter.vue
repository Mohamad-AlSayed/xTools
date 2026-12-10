<script setup lang="ts">
import { extractPdfPages, getPdfPageCount, parsePageRanges } from './pdf-splitter.service';
import { formatBytes } from '@/utils/convert';

const file = ref<File | null>(null);
const pageCount = ref(0);
const ranges = ref('');
const status = ref<'idle' | 'working' | 'done' | 'error'>('idle');
const resultUrl = ref('');
const resultSize = ref(0);

const selectedPages = computed(() => parsePageRanges(ranges.value, pageCount.value));
const resultName = computed(() => (file.value ? file.value.name.replace(/\.pdf$/i, '') : 'document').concat('-pages.pdf'));

function resetResult() {
  if (resultUrl.value) {
    URL.revokeObjectURL(resultUrl.value);
  }
  resultUrl.value = '';
  status.value = 'idle';
}

async function onFileUpload(uploaded: File) {
  resetResult();
  file.value = uploaded;
  try {
    pageCount.value = await getPdfPageCount(uploaded);
  }
  catch {
    pageCount.value = 0;
    status.value = 'error';
  }
}

async function extract() {
  if (!file.value) {
    return;
  }
  resetResult();
  status.value = 'working';
  try {
    const bytes = await extractPdfPages(file.value, selectedPages.value);
    resultSize.value = bytes.length;
    resultUrl.value = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    status.value = 'done';
  }
  catch {
    status.value = 'error';
  }
}

watch(ranges, resetResult);
onBeforeUnmount(resetResult);
</script>

<template>
  <div style="flex: 0 0 100%">
    <div mx-auto max-w-600px>
      <c-file-upload title="Drag and drop a PDF file here, or click to select a file" accept=".pdf" @file-upload="onFileUpload" />

      <c-card v-if="file && pageCount" mt-4>
        <div mb-4 flex gap-2>
          <span flex-1 truncate font-bold>{{ file.name }}</span>
          <span op-60>{{ pageCount }} pages · {{ formatBytes(file.size) }}</span>
        </div>

        <c-input-text
          v-model:value="ranges"
          label="Pages to keep"
          placeholder="e.g. 1-3, 5, 8- (empty = all pages)"
          raw-text
        />

        <div mt-2 op-60>
          {{ selectedPages.length }} of {{ pageCount }} pages selected
        </div>

        <div mt-4 flex justify-center gap-3>
          <c-button :disabled="!selectedPages.length || status === 'working'" @click="extract">
            {{ status === 'working' ? 'Extracting...' : 'Extract pages' }}
          </c-button>
          <c-button v-if="status === 'done'" :href="resultUrl" :download="resultName">
            Download ({{ formatBytes(resultSize) }})
          </c-button>
        </div>
      </c-card>

      <c-alert v-if="status === 'error'" mt-4>
        This file could not be read. Encrypted or damaged PDFs are not supported.
      </c-alert>
    </div>
  </div>
</template>
