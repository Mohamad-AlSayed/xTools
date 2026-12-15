import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/swap-vertical';

export const tool = defineTool({
  name: translate('tools.list-reverser.title'),
  path: '/list-reverser',
  description: translate('tools.list-reverser.description'),
  keywords: ['list', 'reverse', 'invert', 'flip', 'order'],
  component: () => import('./list-reverser.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
