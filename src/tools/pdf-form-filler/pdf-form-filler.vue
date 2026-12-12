<script setup lang="ts">
import { type FormField, type FormFieldValue, fillForm, readFormFields } from './pdf-form-filler.service';
import { unreadablePdfMessage, usePdfFile } from '@/composable/pdfFile';
import { replaceExtension } from '@/utils/file-name';

const { file, pageCount, status, result, error, run, reset, fail, onFileUpload } = usePdfFile();
const fields = ref<FormField[]>([]);
const values = ref<Record<string, FormFieldValue>>({});
const flatten = ref(false);
const hasNoFields = ref(false);

watch(file, async (source) => {
  fields.value = [];
  values.value = {};
  hasNoFields.value = false;
  if (!source) {
    return;
  }
  try {
    const found = await readFormFields(source);
    if (file.value === source) {
      fields.value = found;
      values.value = Object.fromEntries(found.map(field => [field.name, field.value]));
      hasNoFields.value = !found.length;
    }
  }
  catch {
    fail(unreadablePdfMessage);
  }
});

function fill(source: File) {
  return run(
    async () => ({
      data: await fillForm(source, values.value, flatten.value),
      name: replaceExtension(source.name, '-filled.pdf'),
      type: 'application/pdf',
    }),
    'The form could not be filled in.',
  );
}

watch([values, flatten], reset, { deep: true });
</script>

<template>
  <PdfToolLayout
    label="Fill in PDF" working-label="Saving..." :disabled="!fields.length"
    v-bind="{ file, pageCount, status, result, error }" @file-upload="onFileUpload" @run="fill"
  >
    <div v-if="hasNoFields" op-60>
      This PDF has no form fields to fill in.
    </div>
    <div v-for="field of fields" :key="field.name" mb-4>
      <n-checkbox v-if="field.type === 'checkbox'" :checked="values[field.name] === true" :disabled="field.readOnly" @update:checked="values[field.name] = $event">
        {{ field.name }}
      </n-checkbox>
      <c-select
        v-else-if="field.type === 'choice'" v-model:value="values[field.name]" :label="field.name"
        :options="field.options" placeholder="Choose..."
      />
      <c-input-text
        v-else :value="String(values[field.name])" :label="field.name" :readonly="field.readOnly"
        :multiline="field.multiline" :rows="3" placeholder="" raw-text @update:value="values[field.name] = $event"
      />
    </div>
    <n-checkbox v-if="fields.length" v-model:checked="flatten">
      Flatten: make the answers part of the page so they can no longer be edited
    </n-checkbox>
  </PdfToolLayout>
</template>
