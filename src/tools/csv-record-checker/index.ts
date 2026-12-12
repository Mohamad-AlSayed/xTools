import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/table-alert';

export const tool = defineTool({
  name: translate('tools.csv-record-checker.title'),
  path: '/csv-record-checker',
  description: translate('tools.csv-record-checker.description'),
  keywords: ['csv', 'validate', 'check', 'incomplete', 'missing', 'empty', 'rows', 'records'],
  component: () => import('./csv-record-checker.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
