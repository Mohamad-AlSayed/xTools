import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/group';

export const tool = defineTool({
  name: translate('tools.list-grouper.title'),
  path: '/list-grouper',
  description: translate('tools.list-grouper.description'),
  keywords: ['list', 'group', 'chunk', 'split', 'batch'],
  component: () => import('./list-grouper.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
