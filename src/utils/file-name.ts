export function replaceExtension(fileName: string, suffix: string) {
  return fileName.replace(/\.[^./\\]+$/, '') + suffix;
}
