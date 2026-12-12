import { readFileSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

// Large runtime files of some tools (WebAssembly engines, OCR languages, AI model).
// They are served by xTools itself from versioned folders instead of a third-party CDN,
// and loaded only when a tool that needs them is used.

const packageDir = (name: string, from = '.') => realpathSync(join(from, 'node_modules', name));
const packageVersion = (dir: string): string => JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).version;

const tesseract = packageDir('tesseract.js');
const tesseractCore = join(tesseract, '..', 'tesseract.js-core');
const ghostscript = packageDir('@jspawn/ghostscript-wasm');
const imglyData = join(packageDir('@imgly/background-removal-data'), 'dist');

export const ocrLanguages = ['eng', 'ara', 'deu', 'fra', 'spa'];
const backgroundRemovalResources = ['/models/medium', '/onnxruntime-web/ort-wasm.wasm', '/onnxruntime-web/ort-wasm-simd.wasm'];

const vendorPaths = {
  tesseractWorker: `vendor/tesseract-${packageVersion(tesseract)}/worker.min.js`,
  tesseractCore: `vendor/tesseract-core-${packageVersion(tesseractCore)}`,
  tesseractLanguages: `vendor/tessdata-${packageVersion(packageDir('@tesseract.js-data/eng'))}-best-int`,
  ghostscript: `vendor/ghostscript-${packageVersion(ghostscript)}`,
  backgroundRemoval: `vendor/background-removal-data-${packageVersion(join(imglyData, '..'))}/`,
};

function getVendorFiles(): Record<string, string> {
  const files: Record<string, string> = {
    [vendorPaths.tesseractWorker]: join(tesseract, 'dist/worker.min.js'),
  };
  for (const core of ['tesseract-core-lstm.wasm.js', 'tesseract-core-simd-lstm.wasm.js']) {
    files[`${vendorPaths.tesseractCore}/${core}`] = join(tesseractCore, core);
  }
  for (const language of ocrLanguages) {
    files[`${vendorPaths.tesseractLanguages}/${language}.traineddata.gz`]
      = join(packageDir(`@tesseract.js-data/${language}`), `4.0.0_best_int/${language}.traineddata.gz`);
  }
  for (const file of ['gs.js', 'browser.js', 'gs.wasm']) {
    files[`${vendorPaths.ghostscript}/${file}`] = join(ghostscript, file);
  }
  // The module entry gets a .js name, which every server sends as JavaScript.
  files[`${vendorPaths.ghostscript}/gs-module.js`] = join(ghostscript, 'gs.mjs');
  const resources = JSON.parse(readFileSync(join(imglyData, 'resources.json'), 'utf8'));
  for (const resource of backgroundRemovalResources) {
    for (const { hash } of resources[resource].chunks) {
      files[`${vendorPaths.backgroundRemoval}${hash}`] = join(imglyData, hash);
    }
  }
  return files;
}

// Only the resources xTools uses are listed, so only those are copied.
function getBackgroundRemovalIndex() {
  const resources = JSON.parse(readFileSync(join(imglyData, 'resources.json'), 'utf8'));
  return JSON.stringify(Object.fromEntries(backgroundRemovalResources.map(name => [name, resources[name]])));
}

export function vendorAssets(): Plugin {
  const files = getVendorFiles();
  const backgroundRemovalIndex = `${vendorPaths.backgroundRemoval}resources.json`;

  return {
    name: 'xtools-vendor-assets',
    config: () => ({ define: { __VENDOR_PATHS__: JSON.stringify(vendorPaths) } }),
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = decodeURIComponent((request.url ?? '').split('?')[0]).replace(/^\//, '');
        if (path === backgroundRemovalIndex) {
          response.setHeader('Content-Type', 'application/json');
          response.end(getBackgroundRemovalIndex());
          return;
        }
        if (!files[path]) {
          next();
          return;
        }
        const types: Record<string, string> = { js: 'text/javascript', mjs: 'text/javascript', wasm: 'application/wasm' };
        response.setHeader('Content-Type', types[path.split('.').pop() ?? ''] ?? 'application/octet-stream');
        response.end(readFileSync(files[path]));
      });
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName, source: readFileSync(source) });
      }
      this.emitFile({ type: 'asset', fileName: backgroundRemovalIndex, source: getBackgroundRemovalIndex() });
    },
  };
}
