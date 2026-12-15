import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/playlist-remove';

export const tool = defineTool({
  name: translate('tools.list-duplicate-remover.title'),
  path: '/list-duplicate-remover',
  description: translate('tools.list-duplicate-remover.description'),
  keywords: ['list', 'duplicates', 'remove', 'dedupe', 'unique', 'distinct'],
  component: () => import('./list-duplicate-remover.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
