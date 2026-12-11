import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/watermark';

export const tool = defineTool({
  name: translate('tools.image-watermark.title'),
  path: '/image-watermark',
  description: translate('tools.image-watermark.description'),
  keywords: ['image', 'watermark', 'text', 'copyright', 'stamp'],
  component: () => import('./image-watermark.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
