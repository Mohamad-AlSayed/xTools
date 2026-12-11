import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/file-pdf-box';

export const tool = defineTool({
  name: translate('tools.images-to-pdf.title'),
  path: '/images-to-pdf',
  description: translate('tools.images-to-pdf.description'),
  keywords: ['pdf', 'image', 'png', 'jpg', 'jpeg', 'webp', 'convert'],
  component: () => import('./images-to-pdf.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
