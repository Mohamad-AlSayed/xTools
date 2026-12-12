<script setup lang="ts">
import { csvDelimiters, csvToXml, parseCsv } from '@/utils/csv';

const delimiter = ref('');
const rootName = ref('rows');
const rowName = ref('row');

function transformer(value: string) {
  return value.trim() === '' ? '' : csvToXml(parseCsv(value, delimiter.value).rows, rootName.value, rowName.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="delimiter" label="Separator" :options="csvDelimiters" mb-2 />
      <c-input-text v-model:value="rootName" label="Root element" placeholder="rows" mb-2 />
      <c-input-text v-model:value="rowName" label="Row element" placeholder="row" mb-2 />
    </c-card>
  </div>
  <format-transformer
    input-label="Your CSV"
    :input-default="'name,city,age\nAnn,Berlin,30\nOmar,Riyadh,41'"
    output-label="XML"
    output-language="xml"
    :transformer="transformer"
  />
</template>
