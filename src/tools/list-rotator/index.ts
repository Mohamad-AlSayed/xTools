import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/rotate-right';

export const tool = defineTool({
  name: translate('tools.list-rotator.title'),
  path: '/list-rotator',
  description: translate('tools.list-rotator.description'),
  keywords: ['list', 'rotate', 'shift', 'cycle', 'move'],
  component: () => import('./list-rotator.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
