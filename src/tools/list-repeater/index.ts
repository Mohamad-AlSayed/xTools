import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/repeat';

export const tool = defineTool({
  name: translate('tools.list-repeater.title'),
  path: '/list-repeater',
  description: translate('tools.list-repeater.description'),
  keywords: ['list', 'repeat', 'duplicate', 'copy', 'multiply'],
  component: () => import('./list-repeater.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
