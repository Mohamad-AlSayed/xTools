<script setup lang="ts">
import type { ListSortMode } from '@/utils/list';
import { joinList, listSeparators, sortList, splitList } from '@/utils/list';

const sample = 'Banana\nApple\ncherry\nApple\nDate\nbanana\nApple';

const separator = ref('\n');
const mode = ref<ListSortMode>('alphabetical');
const modes = [{ label: 'Alphabetical', value: 'alphabetical' }, { label: 'Numeric', value: 'numeric' }, { label: 'Length', value: 'length' }];
const descending = ref(false);
const caseSensitive = ref(false);

function transformer(value: string) {
  const items = splitList(value, separator.value);
  return joinList(sortList(items, mode.value, descending.value, caseSensitive.value), separator.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-buttons-select v-model:value="mode" :options="modes" mb-3 />
      <c-select v-model:value="separator" label="Items are separated by" :options="listSeparators" mb-2 />
      <n-form-item label="Reverse order" label-placement="left" :show-feedback="false" mb-2>
        <n-switch v-model:value="descending" />
      </n-form-item>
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
