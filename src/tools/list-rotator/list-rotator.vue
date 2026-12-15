<script setup lang="ts">
import { joinList, listSeparators, rotateList, splitList } from '@/utils/list';

const sample = '1\n2\n3\n4\n5';

const separator = ref('\n');
const steps = ref(1);
const direction = ref<'left' | 'right'>('left');
const directions = [{ label: 'First items to the end', value: 'left' }, { label: 'Last items to the start', value: 'right' }];

function transformer(value: string) {
  const items = splitList(value, separator.value);
  return joinList(rotateList(items, steps.value, direction.value === 'right'), separator.value);
}
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <c-card mx-auto max-w-600px>
      <c-buttons-select v-model:value="direction" :options="directions" mb-3 />
      <c-select v-model:value="separator" label="Items are separated by" :options="listSeparators" mb-2 />
      <n-form-item label="Positions" :show-feedback="false" mb-2>
        <n-input-number v-model:value="steps" :min="0" w-full />
      </n-form-item>
    </c-card>
  </div>
  <format-transformer
    input-label="Your list"
    :input-default="sample"
    output-label="Result"
    :transformer="transformer"
  />
</template>
