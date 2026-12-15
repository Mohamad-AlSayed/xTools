<script setup lang="ts">
import { joinList, listSeparators, splitList } from '@/utils/list';

const sample = 'Banana\nApple\ncherry\nApple\nDate\nbanana\nApple';

const separator = ref('\n');
const prefix = ref('"');
const suffix = ref('"');

function transformer(value: string) {
  const items = splitList(value, separator.value);
  return joinList(items.map(item => prefix.value + item + suffix.value), separator.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="separator" label="Items are separated by" :options="listSeparators" mb-2 />
      <c-input-text v-model:value="prefix" label="Before each item" placeholder="Prefix" raw-text mb-2 />
      <c-input-text v-model:value="suffix" label="After each item" placeholder="Suffix" raw-text mb-2 />
    </c-card>
  </div>
  <format-transformer
    input-label="Your list"
    :input-default="sample"
    output-label="Result"
    :transformer="transformer"
  />
</template>
