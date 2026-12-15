<script setup lang="ts">
import { joinList, listSeparators, removeDuplicates, splitList } from '@/utils/list';

const sample = 'Banana\nApple\ncherry\nApple\nDate\nbanana\nApple';

const separator = ref('\n');
const caseSensitive = ref(false);

function transformer(value: string) {
  const items = splitList(value, separator.value);
  return joinList(removeDuplicates(items, caseSensitive.value), separator.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="separator" label="Items are separated by" :options="listSeparators" mb-2 />
      <n-form-item label="Case sensitive" label-placement="left" :show-feedback="false" mb-2>
        <n-switch v-model:value="caseSensitive" />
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
