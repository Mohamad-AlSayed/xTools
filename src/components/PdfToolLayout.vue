<script setup lang="ts">
import type { FileJobResult, FileJobStatus } from '@/composable/fileJob';
import { formatBytes } from '@/utils/convert';

defineProps<{
  file?: File
  pageCount: number
  label: string
  workingLabel: string
  status: FileJobStatus
  result?: FileJobResult
  error?: string
  disabled?: boolean
}>();
defineEmits<{
  (event: 'fileUpload', file: File): void
  (event: 'run', file: File): void
}>();
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <div mx-auto max-w-600px>
      <c-file-upload title="Drag and drop a PDF file here, or click to select a file" accept=".pdf" @file-upload="$emit('fileUpload', $event)" />

      <c-card v-if="file && pageCount" mt-4>
        <div mb-4 flex gap-2>
          <span flex-1 truncate font-bold>{{ file.name }}</span>
          <span op-60>{{ pageCount }} {{ pageCount === 1 ? 'page' : 'pages' }} · {{ formatBytes(file.size) }}</span>
        </div>

        <slot />

        <FileJobActions v-bind="{ label, workingLabel, status, result, error, disabled }" @run="$emit('run', file)" />
      </c-card>
      <c-alert v-else-if="error" mt-4>
        {{ error }}
      </c-alert>
    </div>
  </div>
</template>
