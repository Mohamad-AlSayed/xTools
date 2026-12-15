import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/chart-bar';

export const tool = defineTool({
  name: translate('tools.list-frequency-counter.title'),
  path: '/list-frequency-counter',
  description: translate('tools.list-frequency-counter.description'),
  keywords: ['list', 'count', 'frequency', 'popular', 'common', 'occurrences'],
  component: () => import('./list-frequency-counter.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
