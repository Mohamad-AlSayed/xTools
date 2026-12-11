import { onScopeDispose, readonly, ref, shallowRef } from 'vue';

export interface FileJobOutput {
  data: Uint8Array | Blob
  name: string
  type: string
}

export interface FileJobResult {
  url: string
  name: string
  size: number
}

export type FileJobStatus = 'idle' | 'working' | 'done' | 'error';

// Runs a file producing task and exposes its downloadable result. Only the latest run counts.
export function useFileJob() {
  const status = ref<FileJobStatus>('idle');
  const result = shallowRef<FileJobResult>();
  const error = ref('');
  let runId = 0;

  function reset() {
    runId++;
    if (result.value) {
      URL.revokeObjectURL(result.value.url);
    }
    result.value = undefined;
    error.value = '';
    status.value = 'idle';
  }

  function fail(message: string) {
    reset();
    error.value = message;
    status.value = 'error';
  }

  async function run(task: () => Promise<FileJobOutput>, errorMessage: string | ((err: unknown) => string)) {
    reset();
    const currentRun = runId;
    status.value = 'working';
    try {
      const { data, name, type } = await task();
      if (currentRun !== runId) {
        return;
      }
      const blob = new Blob([data], { type });
      result.value = { url: URL.createObjectURL(blob), name, size: blob.size };
      status.value = 'done';
    }
    catch (err) {
      if (currentRun === runId) {
        fail(typeof errorMessage === 'string' ? errorMessage : errorMessage(err));
      }
    }
  }

  onScopeDispose(reset);

  return { status: readonly(status), result, error: readonly(error), run, reset, fail };
}
