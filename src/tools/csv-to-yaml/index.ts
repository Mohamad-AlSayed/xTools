import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/file-code-outline';

export const tool = defineTool({
  name: translate('tools.csv-to-yaml.title'),
  path: '/csv-to-yaml',
  description: translate('tools.csv-to-yaml.description'),
  keywords: ['csv', 'yaml', 'yml', 'convert', 'table'],
  component: () => import('./csv-to-yaml.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
