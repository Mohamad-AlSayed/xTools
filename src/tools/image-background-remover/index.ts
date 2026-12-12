import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/image-remove-outline';

export const tool = defineTool({
  name: translate('tools.image-background-remover.title'),
  path: '/image-background-remover',
  description: translate('tools.image-background-remover.description'),
  keywords: ['image', 'background', 'remove', 'transparent', 'cutout', 'ai'],
  component: () => import('./image-background-remover.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
