<script setup lang="ts">
import type { FileJobResult, FileJobStatus } from '@/composable/fileJob';
import { formatBytes } from '@/utils/convert';

defineProps<{
  label: string
  workingLabel: string
  status: FileJobStatus
  result?: FileJobResult
  error?: string
  disabled?: boolean
}>();
defineEmits<{ (event: 'run'): void }>();
</script>

<template>
  <div>
    <div mt-4 flex flex-wrap justify-center gap-3>
      <c-button :disabled="disabled || status === 'working'" @click="$emit('run')">
        {{ status === 'working' ? workingLabel : label }}
      </c-button>
      <c-button v-if="result" type="primary" :href="result.url" :download="result.name">
        Download ({{ formatBytes(result.size) }})
      </c-button>
    </div>
    <c-alert v-if="status === 'error'" mt-4>
      {{ error }}
    </c-alert>
  </div>
</template>
