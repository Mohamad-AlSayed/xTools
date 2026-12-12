import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/swap-horizontal';

export const tool = defineTool({
  name: translate('tools.csv-separator-changer.title'),
  path: '/csv-separator-changer',
  description: translate('tools.csv-separator-changer.description'),
  keywords: ['csv', 'separator', 'delimiter', 'comma', 'semicolon', 'tab', 'change'],
  component: () => import('./csv-separator-changer.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
