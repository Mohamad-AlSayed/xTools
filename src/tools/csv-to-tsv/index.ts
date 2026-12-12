import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/table-arrow-right';

export const tool = defineTool({
  name: translate('tools.csv-to-tsv.title'),
  path: '/csv-to-tsv',
  description: translate('tools.csv-to-tsv.description'),
  keywords: ['csv', 'tsv', 'tab', 'convert', 'spreadsheet', 'excel'],
  component: () => import('./csv-to-tsv.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
