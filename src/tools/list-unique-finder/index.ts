import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/playlist-star';

export const tool = defineTool({
  name: translate('tools.list-unique-finder.title'),
  path: '/list-unique-finder',
  description: translate('tools.list-unique-finder.description'),
  keywords: ['list', 'unique', 'single', 'once', 'distinct', 'find'],
  component: () => import('./list-unique-finder.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
