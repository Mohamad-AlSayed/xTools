import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/code-brackets';

export const tool = defineTool({
  name: translate('tools.list-item-unwrapper.title'),
  path: '/list-item-unwrapper',
  description: translate('tools.list-item-unwrapper.description'),
  keywords: ['list', 'unwrap', 'remove', 'prefix', 'suffix', 'quotes', 'strip'],
  component: () => import('./list-item-unwrapper.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-15'),
});
