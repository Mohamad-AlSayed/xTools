<script setup lang="ts">
import { jsonIndents, parseJson, sortJsonKeys, stringifyJson } from '@/utils/json';

const sample = '{"name": "xTools", "author": {"name": "MS", "country": "DE"}, "age": 1}';

const order = ref<'ascending' | 'descending'>('ascending');
const orders = [{ label: 'A to Z', value: 'ascending' }, { label: 'Z to A', value: 'descending' }];
const indent = ref('2');

function transformer(value: string) {
  return value.trim() === '' ? '' : stringifyJson(sortJsonKeys(parseJson(value), order.value === 'descending'), indent.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-buttons-select v-model:value="order" :options="orders" mb-2 />
      <c-select v-model:value="indent" label="Indentation" :options="jsonIndents" mb-2 />
    </c-card>
  </div>
  <format-transformer
    input-label="JSON"
    :input-default="sample"
    output-label="Sorted JSON"
    output-language="json"
    :transformer="transformer"
  />
</template>
