<script setup lang="ts">
import { ocrLanguages, recognizeText } from './image-ocr.service';
import { useCopy } from '@/composable/copy';
import { loadImage } from '@/utils/image';

const { copy } = useCopy();
const file = shallowRef<File>();
const imageUrl = useObjectUrl(file);
const languages = ref(['eng']);
const text = ref('');
const progress = ref<{ status: string; percent: number }>();
const error = ref('');
let runId = 0;

async function recognize() {
  const source = file.value;
  if (!source || !languages.value.length) {
    return;
  }
  const currentRun = ++runId;
  text.value = '';
  error.value = '';
  progress.value = { status: 'starting', percent: 0 };
  try {
    const recognized = await recognizeText(source, languages.value, (status, value) => {
      if (currentRun === runId) {
        progress.value = { status, percent: Math.round(value * 100) };
      }
    });
    if (currentRun === runId) {
      text.value = recognized || 'No text was found in this image.';
    }
  }
  catch {
    if (currentRun === runId) {
      error.value = 'The text could not be read from this image.';
    }
  }
  finally {
    if (currentRun === runId) {
      progress.value = undefined;
    }
  }
}

async function onFileUpload(uploaded: File) {
  try {
    await loadImage(uploaded);
    file.value = uploaded;
    recognize();
  }
  catch {
    file.value = undefined;
    error.value = 'This browser cannot read that image.';
  }
}

watch(languages, recognize);
</script>

<template>
  <div style="flex: 0 0 100%; min-width: 0">
    <div mx-auto max-w-600px>
      <c-file-upload title="Drag and drop an image here, or click to select a file" accept="image/*" @file-upload="onFileUpload" />

      <c-card v-if="file" mt-4>
        <div mb-1>
          Languages in the image
        </div>
        <n-checkbox-group v-model:value="languages" mb-4>
          <n-space>
            <n-checkbox v-for="language of ocrLanguages" :key="language.value" :value="language.value" :label="language.label" />
          </n-space>
        </n-checkbox-group>

        <div flex justify-center>
          <img :src="imageUrl" alt="Image to read" max-h-300px max-w-full rounded>
        </div>

        <div v-if="progress" mt-4>
          <div mb-1 op-60>
            {{ progress.status }}...
          </div>
          <n-progress type="line" :percentage="progress.percent" :show-indicator="false" />
        </div>
        <template v-else-if="text">
          <c-input-text :value="text" label="Text" raw-text autosize readonly multiline mt-4 dir="auto" />
          <div mt-3 flex justify-center>
            <c-button @click="copy(text)">
              Copy text
            </c-button>
          </div>
        </template>
      </c-card>

      <c-alert v-if="error" mt-4>
        {{ error }}
      </c-alert>
    </div>
  </div>
</template>
