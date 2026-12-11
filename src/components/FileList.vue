<script setup lang="ts">
import { formatBytes } from '@/utils/convert';

const props = defineProps<{ files: File[] }>();
const emit = defineEmits<{ (event: 'update:files', files: File[]): void }>();

function moveFile(index: number, offset: number) {
  const next = [...props.files];
  const [file] = next.splice(index, 1);
  next.splice(index + offset, 0, file);
  emit('update:files', next);
}

function removeFile(index: number) {
  emit('update:files', props.files.filter((_, i) => i !== index));
}
</script>

<template>
  <c-card>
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
</template>
