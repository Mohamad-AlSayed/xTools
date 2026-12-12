import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/table-pivot';

export const tool = defineTool({
  name: translate('tools.csv-transposer.title'),
  path: '/csv-transposer',
  description: translate('tools.csv-transposer.description'),
  keywords: ['csv', 'transpose', 'rows', 'columns', 'swap', 'rotate'],
  component: () => import('./csv-transposer.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
