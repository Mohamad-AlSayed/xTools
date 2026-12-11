import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/image-size-select-large';

export const tool = defineTool({
  name: translate('tools.image-resizer.title'),
  path: '/image-resizer',
  description: translate('tools.image-resizer.description'),
  keywords: ['image', 'resize', 'scale', 'width', 'height', 'dimensions'],
  component: () => import('./image-resizer.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
