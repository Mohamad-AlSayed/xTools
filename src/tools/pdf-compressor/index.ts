import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/file-download-outline';

export const tool = defineTool({
  name: translate('tools.pdf-compressor.title'),
  path: '/pdf-compressor',
  description: translate('tools.pdf-compressor.description'),
  keywords: ['pdf', 'compress', 'reduce', 'size', 'smaller', 'shrink', 'optimize', 'ghostscript'],
  component: () => import('./pdf-compressor.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
