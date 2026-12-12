<script setup lang="ts">
import { jsonIndents, parseLooseJson, stringifyJson } from '@/utils/json';

const sample = '{\n  name: \'xTools\', // the hub\n  tools: [1, 2, 3,],\n}';

const indent = ref('2');

function transformer(value: string) {
  return value.trim() === '' ? '' : stringifyJson(parseLooseJson(value), indent.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="indent" label="Indentation" :options="jsonIndents" mb-2 />
    </c-card>
  </div>
  <format-transformer
    input-label="JavaScript object"
    :input-default="sample"
    output-label="JSON"
    output-language="json"
    :transformer="transformer"
  />
</template>
