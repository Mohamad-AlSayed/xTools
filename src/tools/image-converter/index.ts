import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/image-sync-outline';

export const tool = defineTool({
  name: translate('tools.image-converter.title'),
  path: '/image-converter',
  description: translate('tools.image-converter.description'),
  keywords: ['image', 'convert', 'png', 'jpg', 'jpeg', 'webp', 'svg', 'avif', 'bmp', 'gif'],
  component: () => import('./image-converter.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
