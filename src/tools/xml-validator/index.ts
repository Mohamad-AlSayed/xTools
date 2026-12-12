import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/xml';

export const tool = defineTool({
  name: translate('tools.xml-validator.title'),
  path: '/xml-validator',
  description: translate('tools.xml-validator.description'),
  keywords: ['xml', 'validate', 'check', 'well-formed', 'error', 'syntax'],
  component: () => import('./xml-validator.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
