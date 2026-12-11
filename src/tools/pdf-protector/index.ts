import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/file-lock-outline';

export const tool = defineTool({
  name: translate('tools.pdf-protector.title'),
  path: '/pdf-protector',
  description: translate('tools.pdf-protector.description'),
  keywords: ['pdf', 'password', 'protect', 'encrypt', 'lock', 'aes'],
  component: () => import('./pdf-protector.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
