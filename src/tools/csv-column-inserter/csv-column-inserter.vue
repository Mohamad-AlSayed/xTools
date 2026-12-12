<script setup lang="ts">
import { csvDelimiters, insertColumn, parseCsv, toCsv } from '@/utils/csv';

const delimiter = ref('');
const position = ref(1);
const columnName = ref('country');
const columnValue = ref('');

function transformer(value: string) {
  return value.trim() === '' ? '' : (({ rows, delimiter: used }) => toCsv(insertColumn(rows, position.value - 1, columnName.value, columnValue.value), used))(parseCsv(value, delimiter.value));
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="delimiter" label="Separator" :options="csvDelimiters" mb-2 />
      <n-form-item label="Position" :show-feedback="false" mb-2>
        <n-input-number v-model:value="position" :min="1" w-full />
      </n-form-item>
      <c-input-text v-model:value="columnName" label="Header" placeholder="Leave empty if there is no header row" mb-2 />
      <c-input-text v-model:value="columnValue" label="Value in each row" placeholder="Value" mb-2 />
    </c-card>
  </div>
  <format-transformer
    input-label="Your CSV"
    :input-default="'name,city,age\nAnn,Berlin,30\nOmar,Riyadh,41'"
    output-label="CSV"
    :transformer="transformer"
  />
</template>
