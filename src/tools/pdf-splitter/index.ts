import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import FileScissorsIcon from '~icons/mdi/file-document-remove-outline';

export const tool = defineTool({
  name: translate('tools.pdf-splitter.title'),
  path: '/pdf-splitter',
  description: translate('tools.pdf-splitter.description'),
  keywords: ['pdf', 'split', 'extract', 'pages', 'range'],
  component: () => import('./pdf-splitter.vue'),
  icon: FileScissorsIcon,
  createdAt: new Date('2026-12-10'),
});
