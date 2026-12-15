import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/code-brackets';

export const tool = defineTool({
  name: translate('tools.list-item-wrapper.title'),
  path: '/list-item-wrapper',
  description: translate('tools.list-item-wrapper.description'),
  keywords: ['list', 'wrap', 'prefix', 'suffix', 'quote', 'add'],
  component: () => import('./list-item-wrapper.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
