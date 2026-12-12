import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/form-select';

export const tool = defineTool({
  name: translate('tools.pdf-form-filler.title'),
  path: '/pdf-form-filler',
  description: translate('tools.pdf-form-filler.description'),
  keywords: ['pdf', 'form', 'fill', 'fields', 'acroform', 'flatten'],
  component: () => import('./pdf-form-filler.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
