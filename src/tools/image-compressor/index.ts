import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/arrow-collapse-all';

export const tool = defineTool({
  name: translate('tools.image-compressor.title'),
  path: '/image-compressor',
  description: translate('tools.image-compressor.description'),
  keywords: ['image', 'compress', 'reduce', 'size', 'quality', 'jpg', 'webp'],
  component: () => import('./image-compressor.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
