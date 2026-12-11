import { drawImage } from '@/utils/image';

export type WatermarkPosition = 'repeat' | 'center' | 'bottom-left' | 'bottom-right';

export interface WatermarkOptions {
  text: string
  position: WatermarkPosition
  color: string
  opacity: number
  size: number
}

export function addWatermark(image: HTMLImageElement, { text, position, color, opacity, size }: WatermarkOptions) {
  const canvas = drawImage(image);
  const context = canvas.getContext('2d')!;
  // Relative to the image, so the same settings look alike on small and large pictures.
  const fontSize = Math.max(8, Math.max(canvas.width, canvas.height) * size / 100);
  context.font = `600 ${fontSize}px "Inter Variable", sans-serif`;
  context.fillStyle = color;
  context.globalAlpha = opacity / 100;
  context.textBaseline = 'middle';

  if (position === 'repeat') {
    repeatText(context, text, fontSize);
  }
  else if (position === 'center') {
    context.textAlign = 'center';
    context.fillText(text, canvas.width / 2, canvas.height / 2);
  }
  else {
    const isRight = position === 'bottom-right';
    context.textAlign = isRight ? 'right' : 'left';
    context.fillText(text, isRight ? canvas.width - fontSize : fontSize, canvas.height - fontSize);
  }
  return canvas;
}

// Diagonal rows over the whole picture, every other row shifted by half a step.
function repeatText(context: CanvasRenderingContext2D, text: string, fontSize: number) {
  const { width, height } = context.canvas;
  const stepX = context.measureText(text).width + fontSize * 2;
  const stepY = fontSize * 4;
  const rows = Math.ceil(Math.hypot(width, height) / 2 / stepY);
  const columns = Math.ceil(Math.hypot(width, height) / 2 / stepX) + 1;

  context.textAlign = 'center';
  context.translate(width / 2, height / 2);
  context.rotate(-Math.PI / 6);
  for (let row = -rows; row <= rows; row++) {
    const shift = row % 2 === 0 ? 0 : stepX / 2;
    for (let column = -columns; column <= columns; column++) {
      context.fillText(text, column * stepX + shift, row * stepY);
    }
  }
}
