import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/rotate-right';

export const tool = defineTool({
  name: translate('tools.image-rotator.title'),
  path: '/image-rotator',
  description: translate('tools.image-rotator.description'),
  keywords: ['image', 'rotate', 'flip', 'mirror', 'turn'],
  component: () => import('./image-rotator.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
