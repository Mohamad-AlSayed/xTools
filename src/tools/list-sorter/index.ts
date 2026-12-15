import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/sort-alphabetical-ascending';

export const tool = defineTool({
  name: translate('tools.list-sorter.title'),
  path: '/list-sorter',
  description: translate('tools.list-sorter.description'),
  keywords: ['list', 'sort', 'order', 'alphabetical', 'numeric', 'length', 'ascending', 'descending'],
  component: () => import('./list-sorter.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
