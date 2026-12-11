<script setup lang="ts">
const props = defineProps<{
  value: string
  label: string
  selectedCount: number
  pageCount: number
}>();
const emit = defineEmits<{ (event: 'update:value', value: string): void }>();

const ranges = useVModel(props, 'value', emit);
</script>

<template>
  <div>
    <c-input-text v-model:value="ranges" :label="label" placeholder="e.g. 1-3, 5, 8- (empty = all pages)" raw-text />
    <div mt-2 op-60>
      {{ selectedCount }} of {{ pageCount }} pages selected
    </div>
  </div>
</template>
