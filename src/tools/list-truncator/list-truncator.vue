<script setup lang="ts">
import { joinList, listSeparators, splitList, truncateList } from '@/utils/list';

const sample = 'Banana\nApple\ncherry\nApple\nDate\nbanana\nApple';

const separator = ref('\n');
const count = ref(3);
const part = ref<'start' | 'end'>('start');
const parts = [{ label: 'Keep the first items', value: 'start' }, { label: 'Keep the last items', value: 'end' }];

function transformer(value: string) {
  const items = splitList(value, separator.value);
  return joinList(truncateList(items, count.value, part.value === 'end'), separator.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-buttons-select v-model:value="part" :options="parts" mb-3 />
      <c-select v-model:value="separator" label="Items are separated by" :options="listSeparators" mb-2 />
      <n-form-item label="Number of items" :show-feedback="false" mb-2>
        <n-input-number v-model:value="count" :min="0" w-full />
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
