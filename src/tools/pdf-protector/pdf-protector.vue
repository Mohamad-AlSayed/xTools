<script setup lang="ts">
import { protectPdf } from './pdf-protector.service';
import { usePdfFile } from '@/composable/pdfFile';
import { replaceExtension } from '@/utils/file-name';

const { file, pageCount, status, result, error, run, reset, onFileUpload } = usePdfFile();
const password = ref('');
const confirmation = ref('');
const isMismatch = computed(() => confirmation.value !== '' && confirmation.value !== password.value);

function protect(source: File) {
  return run(
    async () => ({
      data: await protectPdf(source, password.value),
      name: replaceExtension(source.name, '-protected.pdf'),
      type: 'application/pdf',
    }),
    'This file could not be protected.',
  );
}

watch([password, confirmation], reset);
</script>

<template>
  <PdfToolLayout
    label="Protect PDF" working-label="Encrypting..." :disabled="!password || password !== confirmation"
    v-bind="{ file, pageCount, status, result, error }" @file-upload="onFileUpload" @run="protect"
  >
    <c-input-text v-model:value="password" type="password" label="Password" placeholder="Password to open the file" autocomplete="new-password" raw-text mb-4 />
    <c-input-text v-model:value="confirmation" type="password" label="Repeat password" placeholder="Repeat the password" autocomplete="new-password" raw-text />
    <div mt-2 op-60>
      {{ isMismatch ? 'The passwords do not match.' : 'Keep the password safe: it cannot be recovered.' }}
    </div>
  </PdfToolLayout>
</template>
