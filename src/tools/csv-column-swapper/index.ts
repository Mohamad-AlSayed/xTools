import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/swap-horizontal-bold';

export const tool = defineTool({
  name: translate('tools.csv-column-swapper.title'),
  path: '/csv-column-swapper',
  description: translate('tools.csv-column-swapper.description'),
  keywords: ['csv', 'swap', 'move', 'reorder', 'columns'],
  component: () => import('./csv-column-swapper.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
