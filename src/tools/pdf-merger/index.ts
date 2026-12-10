import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import FileMultipleIcon from '~icons/mdi/file-document-multiple-outline';

export const tool = defineTool({
  name: translate('tools.pdf-merger.title'),
  path: '/pdf-merger',
  description: translate('tools.pdf-merger.description'),
  keywords: ['pdf', 'merge', 'combine', 'join', 'concatenate'],
  component: () => import('./pdf-merger.vue'),
  icon: FileMultipleIcon,
  createdAt: new Date('2026-12-10'),
});
