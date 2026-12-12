import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/image-multiple-outline';

export const tool = defineTool({
  name: translate('tools.pdf-image-extractor.title'),
  path: '/pdf-image-extractor',
  description: translate('tools.pdf-image-extractor.description'),
  keywords: ['pdf', 'image', 'extract', 'pictures', 'photos', 'png'],
  component: () => import('./pdf-image-extractor.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
