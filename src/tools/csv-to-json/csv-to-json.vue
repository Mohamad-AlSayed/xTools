<script setup lang="ts">
import { csvDelimiters, csvToRecords, parseCsv } from '@/utils/csv';

const delimiter = ref('');
const header = ref(true);
const typed = ref(true);

function transformer(value: string) {
  return value.trim() === '' ? '' : JSON.stringify(csvToRecords(parseCsv(value, delimiter.value).rows, { header: header.value, typed: typed.value }), null, 2);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="delimiter" label="Separator" :options="csvDelimiters" mb-2 />
      <n-form-item label="First row is header" label-placement="left" label-width="150" :show-feedback="false" mb-2>
        <n-switch v-model:value="header" />
      </n-form-item>
      <n-form-item label="Detect numbers and booleans" label-placement="left" label-width="150" :show-feedback="false" mb-2>
        <n-switch v-model:value="typed" />
      </n-form-item>
    </c-card>
  </div>
  <format-transformer
    input-label="Your CSV"
    :input-default="'name,city,age\nAnn,Berlin,30\nOmar,Riyadh,41'"
    output-label="JSON"
    output-language="json"
    :transformer="transformer"
  />
</template>
