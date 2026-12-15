<script setup lang="ts">
import { groupList, joinList, listSeparators, splitList } from '@/utils/list';

const sample = 'January\nFebruary\nMarch\nApril\nMay\nJune\nJuly\nAugust\nSeptember\nOctober\nNovember\nDecember';

const separator = ref('\n');
const size = ref(3);

function transformer(value: string) {
  const items = splitList(value, separator.value);
  return groupList(items, size.value).map(group => joinList(group, separator.value === '\n' ? ',' : separator.value)).join('\n');
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="separator" label="Items are separated by" :options="listSeparators" mb-2 />
      <n-form-item label="Items per group" :show-feedback="false" mb-2>
        <n-input-number v-model:value="size" :min="1" w-full />
      </n-form-item>
    </c-card>
  </div>
  <format-transformer
    input-label="Your list"
    :input-default="sample"
    output-label="Result"
    :transformer="transformer"
  />
</template>
