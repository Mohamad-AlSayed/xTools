<script setup lang="ts">
import { joinList, listSeparators, splitList, unwrapItem } from '@/utils/list';

const sample = '"Banana"\n"Apple"\n"Cherry"';

const separator = ref('\n');
const prefix = ref('"');
const suffix = ref('"');

function transformer(value: string) {
  const items = splitList(value, separator.value);
  return joinList(items.map(item => unwrapItem(item, prefix.value, suffix.value)), separator.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="separator" label="Items are separated by" :options="listSeparators" mb-2 />
      <c-input-text v-model:value="prefix" label="Remove from the start" placeholder="Prefix" raw-text mb-2 />
      <c-input-text v-model:value="suffix" label="Remove from the end" placeholder="Suffix" raw-text mb-2 />
    </c-card>
  </div>
  <format-transformer
    input-label="Your list"
    :input-default="sample"
    output-label="Result"
    :transformer="transformer"
  />
</template>
