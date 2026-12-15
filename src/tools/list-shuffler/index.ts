import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/shuffle-variant';

export const tool = defineTool({
  name: translate('tools.list-shuffler.title'),
  path: '/list-shuffler',
  description: translate('tools.list-shuffler.description'),
  keywords: ['list', 'shuffle', 'random', 'randomize', 'order'],
  component: () => import('./list-shuffler.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
