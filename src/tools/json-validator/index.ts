import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/code-json';

export const tool = defineTool({
  name: translate('tools.json-validator.title'),
  path: '/json-validator',
  description: translate('tools.json-validator.description'),
  keywords: ['json', 'validate', 'check', 'lint', 'error', 'syntax'],
  component: () => import('./json-validator.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
