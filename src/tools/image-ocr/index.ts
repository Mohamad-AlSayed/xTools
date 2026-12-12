import { defineTool } from '../tool';
import { translate } from '@/plugins/i18n.plugin';
import Icon from '~icons/mdi/text-recognition';

export const tool = defineTool({
  name: translate('tools.image-ocr.title'),
  path: '/image-ocr',
  description: translate('tools.image-ocr.description'),
  keywords: ['ocr', 'text', 'image', 'recognize', 'scan', 'read', 'tesseract'],
  component: () => import('./image-ocr.vue'),
  icon: Icon,
  createdAt: new Date('2026-12-12'),
});
