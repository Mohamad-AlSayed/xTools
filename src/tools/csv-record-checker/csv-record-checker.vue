<script setup lang="ts">
import { checkCsvRecords, csvDelimiters, parseCsv } from '@/utils/csv';

const delimiter = ref('');
const emptyValues = ref(true);

function transformer(value: string) {
  return value.trim() === '' ? '' : checkCsvRecords(parseCsv(value, delimiter.value).rows, emptyValues.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="delimiter" label="Separator" :options="csvDelimiters" mb-2 />
      <n-form-item label="Report empty values" label-placement="left" label-width="150" :show-feedback="false" mb-2>
        <n-switch v-model:value="emptyValues" />
      </n-form-item>
    </c-card>
  </div>
  <format-transformer
    input-label="Your CSV"
    :input-default="'name,city,age\nAnn,Berlin,30\nOmar,,41\nLea,Paris\nSam,Rome,25,extra'"
    output-label="Report"
    :transformer="transformer"
  />
</template>
