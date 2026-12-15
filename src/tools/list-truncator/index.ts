import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/content-cut';

export const tool = defineTool({
  name: translate('tools.list-truncator.title'),
  path: '/list-truncator',
  description: translate('tools.list-truncator.description'),
  keywords: ['list', 'truncate', 'limit', 'first', 'last', 'head', 'tail', 'cut'],
  component: () => import('./list-truncator.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
