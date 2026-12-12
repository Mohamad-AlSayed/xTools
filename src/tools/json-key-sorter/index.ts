import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/sort-alphabetical-ascending';

export const tool = defineTool({
  name: translate('tools.json-key-sorter.title'),
  path: '/json-key-sorter',
  description: translate('tools.json-key-sorter.description'),
  keywords: ['json', 'sort', 'keys', 'order', 'alphabetical'],
  component: () => import('./json-key-sorter.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
