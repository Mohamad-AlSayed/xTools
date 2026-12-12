<script setup lang="ts">
import { csvDelimiters, parseCsv, swapColumns, toCsv } from '@/utils/csv';

const delimiter = ref('');
const first = ref(1);
const second = ref(2);

function transformer(value: string) {
  return value.trim() === '' ? '' : (({ rows, delimiter: used }) => toCsv(swapColumns(rows, first.value - 1, second.value - 1), used))(parseCsv(value, delimiter.value));
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="delimiter" label="Separator" :options="csvDelimiters" mb-2 />
      <n-form-item label="Swap columns" :show-feedback="false" mb-2>
        <n-input-number v-model:value="first" :min="1" flex-1 />
        <span mx-3>and</span>
        <n-input-number v-model:value="second" :min="1" flex-1 />
      </n-form-item>
    </c-card>
  </div>
  <format-transformer
    input-label="Your CSV"
    :input-default="'name,city,age\nAnn,Berlin,30\nOmar,Riyadh,41'"
    output-label="CSV"
    :transformer="transformer"
  />
</template>
