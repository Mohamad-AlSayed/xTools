<script setup lang="ts">
import { type PageSize, convertImagesToPdf } from './images-to-pdf.service';
import { useFileJob } from '@/composable/fileJob';

const files = ref<File[]>([]);
const pageSize = ref<PageSize>('a4');
const pageSizes = [{ label: 'A4', value: 'a4' }, { label: 'Letter', value: 'letter' }, { label: 'Same as image', value: 'image' }];
const margin = ref(0);
const margins = [{ label: 'None', value: 0 }, { label: 'Small', value: 18 }, { label: 'Large', value: 36 }];
const { status, result, error, run, reset } = useFileJob();

function onFilesUpload(uploaded: File[]) {
  files.value = [...files.value, ...uploaded.filter(file => file.type.startsWith('image/'))];
}

function convert() {
  return run(
    async () => ({
      data: await convertImagesToPdf(files.value, pageSize.value, margin.value),
      name: 'images.pdf',
      type: 'application/pdf',
    }),
    'One of the images could not be read by this browser.',
  );
}

watch([files, pageSize, margin], reset);
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <div mx-auto max-w-600px>
      <c-file-upload title="Drag and drop images here, or click to select files" accept="image/*" multiple @files-upload="onFilesUpload" />

      <template v-if="files.length">
        <FileList v-model:files="files" mt-4 />
        <c-card mt-4>
          <div flex flex-wrap gap-6>
            <c-buttons-select v-model:value="pageSize" label="Page size" label-position="top" :options="pageSizes" />
            <c-buttons-select v-model:value="margin" label="Margin" label-position="top" :options="margins" />
          </div>
        </c-card>
        <FileJobActions label="Create PDF" working-label="Creating..." v-bind="{ status, result, error }" @run="convert" />
      </template>
    </div>
  </div>
</template>
