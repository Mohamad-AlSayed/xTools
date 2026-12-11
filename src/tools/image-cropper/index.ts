import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/crop';

export const tool = defineTool({
  name: translate('tools.image-cropper.title'),
  path: '/image-cropper',
  description: translate('tools.image-cropper.description'),
  keywords: ['image', 'crop', 'cut', 'trim'],
  component: () => import('./image-cropper.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-11'),
});
