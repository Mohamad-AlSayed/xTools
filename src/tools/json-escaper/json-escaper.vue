<script setup lang="ts">
import { escapeJsonString, unescapeJsonString } from '@/utils/json';

const sample = 'He said "hello"\n\tand left.';

const mode = ref<'escape' | 'unescape'>('escape');
const modes = [{ label: 'Escape', value: 'escape' }, { label: 'Unescape', value: 'unescape' }];

function transformer(value: string) {
  return value === '' ? '' : mode.value === 'escape' ? escapeJsonString(value) : unescapeJsonString(value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-buttons-select v-model:value="mode" :options="modes" mb-2 />
    </c-card>
  </div>
  <format-transformer
    input-label="Text"
    :input-default="sample"
    output-label="Result"
    :transformer="transformer"
  />
</template>
