export type ImageFormat = 'png' | 'jpeg' | 'webp';

interface Size {
  width: number
  height: number
}

export const imageFormats: Record<ImageFormat, { label: string; type: string; extension: string }> = {
  png: { label: 'PNG', type: 'image/png', extension: 'png' },
  jpeg: { label: 'JPG', type: 'image/jpeg', extension: 'jpg' },
  webp: { label: 'WebP', type: 'image/webp', extension: 'webp' },
};

const formatNames = Object.keys(imageFormats) as ImageFormat[];

export const imageFormatOptions = formatNames.map(value => ({ value, label: imageFormats[value].label }));

// Keeps the format of the file when the browser can write it, PNG otherwise.
export function getOutputFormat(file: File): ImageFormat {
  return formatNames.find(format => imageFormats[format].type === file.type) ?? 'png';
}

export async function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (!image.naturalWidth || !image.naturalHeight) {
      throw new Error('The image has no dimensions');
    }
    return image;
  }
  finally {
    URL.revokeObjectURL(url);
  }
}

export function createCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const context = canvas.getContext('2d')!;
  context.imageSmoothingQuality = 'high';
  return { canvas, context };
}

export function drawImage(image: HTMLImageElement, width = image.naturalWidth, height = image.naturalHeight) {
  const { canvas, context } = createCanvas(width, height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

// JPG has no transparency: put the picture on white instead of the default black.
function flattenOnWhite(source: HTMLCanvasElement) {
  const { canvas, context } = createCanvas(source.width, source.height);
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(source, 0, 0);
  return canvas;
}

export async function canvasToBlob(canvas: HTMLCanvasElement, format: ImageFormat, quality = 0.92): Promise<Blob> {
  const { type, label } = imageFormats[format];
  const source = format === 'jpeg' ? flattenOnWhite(canvas) : canvas;
  const blob = await new Promise<Blob | null>(resolve => source.toBlob(resolve, type, quality));
  if (!blob) {
    throw new Error('The image is too large for this browser.');
  }
  if (blob.type !== type) {
    throw new Error(`This browser cannot create ${label} images.`);
  }
  return blob;
}

export function fitWithin({ width, height }: Size, maxSide: number): Size {
  const ratio = Math.min(1, maxSide / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * ratio)), height: Math.max(1, Math.round(height * ratio)) };
}
