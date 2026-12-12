import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/code-json';

export const tool = defineTool({
  name: translate('tools.tsv-to-json.title'),
  path: '/tsv-to-json',
  description: translate('tools.tsv-to-json.description'),
  keywords: ['tsv', 'tab', 'json', 'convert', 'spreadsheet', 'excel'],
  component: () => import('./tsv-to-json.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
