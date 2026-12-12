<script setup lang="ts">
import { csvDelimiters, parseCsv, toCsv } from '@/utils/csv';

const delimiter = ref('');

function transformer(value: string) {
  return value.trim() === '' ? '' : toCsv(parseCsv(value, delimiter.value).rows, '\t');
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="delimiter" label="Separator" :options="csvDelimiters" mb-2 />
    </c-card>
  </div>
  <format-transformer
    input-label="Your CSV"
    :input-default="'name,city,age\nAnn,Berlin,30\nOmar,Riyadh,41'"
    output-label="TSV"
    :transformer="transformer"
  />
</template>
