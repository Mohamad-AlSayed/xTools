import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/xml';

export const tool = defineTool({
  name: translate('tools.csv-to-xml.title'),
  path: '/csv-to-xml',
  description: translate('tools.csv-to-xml.description'),
  keywords: ['csv', 'xml', 'convert', 'table'],
  component: () => import('./csv-to-xml.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
