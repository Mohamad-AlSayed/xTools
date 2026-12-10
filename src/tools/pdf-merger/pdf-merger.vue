<script setup lang="ts">
import { mergePdfFiles } from './pdf-merger.service';
import { formatBytes } from '@/utils/convert';

const files = ref<File[]>([]);
const status = ref<'idle' | 'merging' | 'done' | 'error'>('idle');
const resultUrl = ref('');
const resultSize = ref(0);

function resetResult() {
  if (resultUrl.value) {
    URL.revokeObjectURL(resultUrl.value);
  }
  resultUrl.value = '';
  status.value = 'idle';
}

function onFilesUpload(uploaded: File[]) {
  files.value = [...files.value, ...uploaded.filter(file => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'))];
  resetResult();
}

function moveFile(index: number, offset: number) {
  const target = index + offset;
  if (target < 0 || target >= files.value.length) {
    return;
  }
  const next = [...files.value];
  [next[index], next[target]] = [next[target], next[index]];
  files.value = next;
  resetResult();
}

function removeFile(index: number) {
  files.value = files.value.filter((_, i) => i !== index);
  resetResult();
}

async function merge() {
  resetResult();
  status.value = 'merging';
  try {
    const bytes = await mergePdfFiles(files.value);
    resultSize.value = bytes.length;
    resultUrl.value = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    status.value = 'done';
  }
  catch {
    status.value = 'error';
  }
}

onBeforeUnmount(resetResult);
</script>

<template>
  <div style="flex: 0 0 100%">
    <div mx-auto max-w-600px>
      <c-file-upload title="Drag and drop PDF files here, or click to select files" accept=".pdf" multiple @files-upload="onFilesUpload" />

      <c-card v-if="files.length" mt-4>
        <div v-for="(file, index) of files" :key="`${file.name}-${index}`" flex items-center gap-2 py-1>
          <span w-6 text-right op-60>{{ index + 1 }}.</span>
          <span flex-1 truncate>{{ file.name }}</span>
          <span op-60>{{ formatBytes(file.size) }}</span>
          <c-button size="small" variant="text" :disabled="index === 0" aria-label="Move up" @click="moveFile(index, -1)">
            <icon-mdi-arrow-up />
          </c-button>
          <c-button size="small" variant="text" :disabled="index === files.length - 1" aria-label="Move down" @click="moveFile(index, 1)">
            <icon-mdi-arrow-down />
          </c-button>
          <c-button size="small" variant="text" aria-label="Remove" @click="removeFile(index)">
            <icon-mdi-close />
          </c-button>
        </div>
      </c-card>

      <div v-if="files.length" mt-4 flex justify-center gap-3>
        <c-button :disabled="files.length < 2 || status === 'merging'" @click="merge">
          {{ status === 'merging' ? 'Merging...' : `Merge ${files.length} files` }}
        </c-button>
        <c-button v-if="status === 'done'" :href="resultUrl" download="merged.pdf">
          Download merged.pdf ({{ formatBytes(resultSize) }})
        </c-button>
      </div>

      <c-alert v-if="status === 'error'" mt-4>
        One of the files could not be read. Encrypted or damaged PDFs are not supported.
      </c-alert>
    </div>
  </div>
</template>
