<script setup lang="ts">
import { csvDelimiters, csvOutputDelimiters, parseCsv, toCsv } from '@/utils/csv';

const delimiter = ref('');
const outputDelimiter = ref(',');

function transformer(value: string) {
  return value.trim() === '' ? '' : toCsv(parseCsv(value, delimiter.value).rows, outputDelimiter.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="delimiter" label="Current separator" :options="csvDelimiters" mb-2 />
      <c-select v-model:value="outputDelimiter" label="New separator" :options="csvOutputDelimiters" mb-2 />
    </c-card>
  </div>
  <format-transformer
    input-label="Your CSV"
    :input-default="'name;city;age\nAnn;Berlin;30\nOmar;Riyadh;41'"
    output-label="CSV"
    :transformer="transformer"
  />
</template>
