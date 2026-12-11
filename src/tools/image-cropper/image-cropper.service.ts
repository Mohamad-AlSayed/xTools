import { createCanvas } from '@/utils/image';

interface Point {
  x: number
  y: number
}

interface Size {
  width: number
  height: number
}

export type CropArea = Point & Size;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function roundArea(area: CropArea, bounds: Size): CropArea {
  const x = clamp(Math.round(area.x), 0, bounds.width - 1);
  const y = clamp(Math.round(area.y), 0, bounds.height - 1);
  return {
    x,
    y,
    width: clamp(Math.round(area.width), 1, bounds.width - x),
    height: clamp(Math.round(area.height), 1, bounds.height - y),
  };
}

// Area between two corners, in whole image pixels, optionally with a fixed width / height ratio.
export function getAreaFromDrag(start: Point, end: Point, bounds: Size, ratio?: number): CropArea {
  const isLeft = end.x < start.x;
  const isUp = end.y < start.y;
  const roomX = isLeft ? start.x : bounds.width - start.x;
  const roomY = isUp ? start.y : bounds.height - start.y;
  let width = Math.min(Math.abs(end.x - start.x), roomX);
  let height = Math.min(Math.abs(end.y - start.y), roomY);

  if (ratio) {
    width = Math.min(Math.max(width, height * ratio), roomX, roomY * ratio);
    height = width / ratio;
  }

  return roundArea({
    x: isLeft ? start.x - width : start.x,
    y: isUp ? start.y - height : start.y,
    width,
    height,
  }, bounds);
}

export function moveArea(area: CropArea, offset: Point, bounds: Size): CropArea {
  return {
    ...area,
    x: Math.round(clamp(area.x + offset.x, 0, bounds.width - area.width)),
    y: Math.round(clamp(area.y + offset.y, 0, bounds.height - area.height)),
  };
}

// Largest centered area with the given ratio.
export function getCenteredArea(bounds: Size, ratio?: number): CropArea {
  const width = ratio ? Math.min(bounds.width, bounds.height * ratio) : bounds.width;
  const height = ratio ? width / ratio : bounds.height;
  return roundArea({ x: (bounds.width - width) / 2, y: (bounds.height - height) / 2, width, height }, bounds);
}

export function cropImage(image: HTMLImageElement, { x, y, width, height }: CropArea) {
  const { canvas, context } = createCanvas(width, height);
  context.drawImage(image, x, y, width, height, 0, 0, width, height);
  return canvas;
}
