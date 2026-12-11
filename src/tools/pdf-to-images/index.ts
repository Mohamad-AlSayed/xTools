import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/file-image-outline';

export const tool = defineTool({
  name: translate('tools.pdf-to-images.title'),
  path: '/pdf-to-images',
  description: translate('tools.pdf-to-images.description'),
  keywords: ['pdf', 'png', 'jpg', 'jpeg', 'image', 'convert', 'pages'],
  component: () => import('./pdf-to-images.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
