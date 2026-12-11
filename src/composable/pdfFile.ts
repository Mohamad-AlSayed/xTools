import { computed, ref, shallowRef } from 'vue';
import { useFileJob } from './fileJob';
import { getPdfPageCount, parsePageRanges } from '@/utils/pdf';

export const unreadablePdfMessage = 'This file could not be read. Encrypted or damaged PDFs are not supported.';

// One selected PDF, the pages chosen in it and the job that processes it.
export function usePdfFile() {
  const job = useFileJob();
  const file = shallowRef<File>();
  const pageCount = ref(0);
  const ranges = ref('');
  const selectedPages = computed(() => parsePageRanges(ranges.value, pageCount.value));

  async function onFileUpload(uploaded: File) {
    job.reset();
    file.value = uploaded;
    pageCount.value = 0;
    ranges.value = '';
    try {
      const count = await getPdfPageCount(uploaded);
      if (file.value === uploaded) {
        pageCount.value = count;
      }
    }
    catch {
      if (file.value === uploaded) {
        job.fail(unreadablePdfMessage);
      }
    }
  }

  return { ...job, file, pageCount, ranges, selectedPages, onFileUpload };
}
