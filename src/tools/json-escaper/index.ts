import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/code-string';

export const tool = defineTool({
  name: translate('tools.json-escaper.title'),
  path: '/json-escaper',
  description: translate('tools.json-escaper.description'),
  keywords: ['json', 'escape', 'unescape', 'string', 'quotes', 'backslash', 'newline'],
  component: () => import('./json-escaper.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
