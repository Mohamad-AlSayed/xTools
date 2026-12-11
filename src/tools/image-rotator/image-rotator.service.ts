import { createCanvas } from '@/utils/image';

export function getRotatedSize(width: number, height: number, angle: number) {
  const radians = angle * Math.PI / 180;
  const sin = Math.abs(Math.sin(radians));
  const cos = Math.abs(Math.cos(radians));
  return { width: Math.round(width * cos + height * sin), height: Math.round(width * sin + height * cos) };
}

export function rotateImage(image: HTMLImageElement, { angle, flipX, flipY }: { angle: number; flipX: boolean; flipY: boolean }) {
  const size = getRotatedSize(image.naturalWidth, image.naturalHeight, angle);
  const { canvas, context } = createCanvas(size.width, size.height);
  context.translate(canvas.width / 2, canvas.height / 2);
  // The flip applies to what is on screen, so it comes after the rotation.
  context.scale(flipX ? -1 : 1, flipY ? -1 : 1);
  context.rotate(angle * Math.PI / 180);
  context.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2);
  return canvas;
}
