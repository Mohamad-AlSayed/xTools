<script setup lang="ts">
import { checkXml } from '@/utils/json';

const sample = '<note>\n  <to>Ann</to>\n  <body>Hello</body>\n</note>';

function transformer(value: string) {
  return value.trim() === '' ? '' : checkXml(value);
}
</script>

<template>
  <format-transformer
    input-label="XML"
    :input-default="sample"
    output-label="Result"
    :transformer="transformer"
  />
</template>
