<script setup lang="ts">
import { joinList, listSeparators, shuffleList, splitList } from '@/utils/list';

const sample = 'Banana\nApple\ncherry\nApple\nDate\nbanana\nApple';

const separator = ref('\n');
const round = ref(0);

function transformer(value: string) {
  const items = splitList(value, separator.value);
  return joinList(round.value >= 0 ? shuffleList(items) : items, separator.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-select v-model:value="separator" label="Items are separated by" :options="listSeparators" mb-2 />
      <c-button @click="round++">
        Shuffle again
      </c-button>
    </c-card>
  </div>
  <format-transformer
    input-label="Your list"
    :input-default="sample"
    output-label="Result"
    :transformer="transformer"
  />
</template>
