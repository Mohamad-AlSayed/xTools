import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/code-json';

export const tool = defineTool({
  name: translate('tools.csv-to-json.title'),
  path: '/csv-to-json',
  description: translate('tools.csv-to-json.description'),
  keywords: ['csv', 'json', 'convert', 'table'],
  component: () => import('./csv-to-json.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
