import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/language-javascript';

export const tool = defineTool({
  name: translate('tools.js-object-to-json.title'),
  path: '/js-object-to-json',
  description: translate('tools.js-object-to-json.description'),
  keywords: ['javascript', 'js', 'object', 'json5', 'convert', 'stringify', 'quotes'],
  component: () => import('./js-object-to-json.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
