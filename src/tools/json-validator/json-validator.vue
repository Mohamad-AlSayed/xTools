<script setup lang="ts">
import { describeJson, parseJson } from '@/utils/json';

const sample = '{\n  "name": "xTools",\n  "tools": [1, 2, 3]\n}';

function transformer(value: string) {
  return value.trim() === '' ? '' : describeJson(parseJson(value));
}
</script>

<template>
  <format-transformer
    input-label="JSON"
    :input-default="sample"
    output-label="Result"
    :transformer="transformer"
  />
</template>
