// Pixel layouts of decoded PDF.js images (ImageKind in pdfjs-dist).
export const imageKinds = { grayscale1Bit: 1, rgb: 2, rgba: 3 };

export function toRgba({ width, height, kind, data }: { width: number; height: number; kind: number; data: Uint8ClampedArray }) {
  if (kind === imageKinds.rgba) {
    return data;
  }
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let pixel = 0; pixel < width * height; pixel++) {
    if (kind === imageKinds.rgb) {
      rgba.set(data.subarray(pixel * 3, pixel * 3 + 3), pixel * 4);
    }
    else {
      // One bit per pixel, rows padded to whole bytes, 1 is white.
      const row = Math.floor(pixel / width);
      const bit = row * Math.ceil(width / 8) * 8 + (pixel % width);
      const value = (data[bit >> 3] >> (7 - (bit & 7))) & 1 ? 255 : 0;
      rgba.fill(value, pixel * 4, pixel * 4 + 3);
    }
    rgba[pixel * 4 + 3] = 255;
  }
  return rgba;
}
