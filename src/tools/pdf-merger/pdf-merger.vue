<script setup lang="ts">
import { mergePdfFiles } from './pdf-merger.service';
import { useFileJob } from '@/composable/fileJob';

const files = ref<File[]>([]);
const { status, result, error, run, reset } = useFileJob();

function onFilesUpload(uploaded: File[]) {
  files.value = [...files.value, ...uploaded.filter(file => file.name.toLowerCase().endsWith('.pdf'))];
}

function merge() {
  return run(
    async () => ({ data: await mergePdfFiles(files.value), name: 'merged.pdf', type: 'application/pdf' }),
    'One of the files could not be read. Encrypted or damaged PDFs are not supported.',
  );
}

watch(files, reset);
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <div mx-auto max-w-600px>
      <c-file-upload title="Drag and drop PDF files here, or click to select files" accept=".pdf" multiple @files-upload="onFilesUpload" />

      <template v-if="files.length">
        <FileList v-model:files="files" mt-4 />
        <FileJobActions
          :label="`Merge ${files.length} files`" working-label="Merging..." :disabled="files.length < 2"
          v-bind="{ status, result, error }" @run="merge"
        />
      </template>
    </div>
  </div>
</template>
