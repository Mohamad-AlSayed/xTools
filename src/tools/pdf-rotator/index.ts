import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/file-rotate-right-outline';

export const tool = defineTool({
  name: translate('tools.pdf-rotator.title'),
  path: '/pdf-rotator',
  description: translate('tools.pdf-rotator.description'),
  keywords: ['pdf', 'rotate', 'turn', 'orientation', 'pages'],
  component: () => import('./pdf-rotator.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
