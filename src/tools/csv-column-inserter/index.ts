import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/table-column-plus-after';

export const tool = defineTool({
  name: translate('tools.csv-column-inserter.title'),
  path: '/csv-column-inserter',
  description: translate('tools.csv-column-inserter.description'),
  keywords: ['csv', 'insert', 'add', 'column'],
  component: () => import('./csv-column-inserter.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
