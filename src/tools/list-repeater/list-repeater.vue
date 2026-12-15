<script setup lang="ts">
import { joinList, listSeparators, repeatList, splitList } from '@/utils/list';

const sample = 'Red\nGreen\nBlue';

const separator = ref('\n');
const times = ref(2);
const interleave = ref(false);

function transformer(value: string) {
  const items = splitList(value, separator.value);
  return joinList(repeatList(items, times.value, interleave.value), separator.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="separator" label="Items are separated by" :options="listSeparators" mb-2 />
      <n-form-item label="Times" :show-feedback="false" mb-2>
        <n-input-number v-model:value="times" :min="1" w-full />
      </n-form-item>
      <n-form-item label="Repeat each item in place" label-placement="left" :show-feedback="false" mb-2>
        <n-switch v-model:value="interleave" />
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
