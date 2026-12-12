# xTools by MS

A hub of handy tools for developers and people working in IT: https://xtools.ms.sy

Every tool runs in the browser. Files you open in the PDF and image tools are processed on your device and are never uploaded.

Large engines and models (OCR, PDF compression, background removal) are served by xTools itself from `/vendor/`, copied from their npm packages at build time by `vite.config.vendor.ts`. No third-party CDN is used.

## Development

Requires Node.js 22 and pnpm 9.

```sh
pnpm install
pnpm dev                 # development server
pnpm test                # unit tests
pnpm exec vite build     # production build in dist/
```

Production runs as a static nginx container, see `Dockerfile` and `compose.yaml`.

## Credits

- Based on [IT-Tools](https://github.com/CorentinTh/it-tools) by Corentin Thomasset (GPL-3.0).
- Some tools are adapted from [omni-tools](https://github.com/iib0011/omni-tools) by iib0011 (MIT).
- PDF handling uses [@cantoo/pdf-lib](https://github.com/cantoo-scribe/pdf-lib) (MIT) and [PDF.js](https://github.com/mozilla/pdf.js) (Apache-2.0).
- OCR: [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0) with [tessdata](https://github.com/tesseract-ocr/tessdata_best) language models.
- PDF compression: [Ghostscript](https://www.ghostscript.com/) compiled to WebAssembly by [ghostscript-wasm](https://github.com/jsscheller/ghostscript-wasm) (AGPL-3.0).
- Background removal: [@imgly/background-removal](https://github.com/imgly/background-removal-js) by IMG.LY (AGPL-3.0) on [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT).
- Font: [Inter](https://rsms.me/inter/) (SIL Open Font License).

## License

GPL-3.0, see [LICENSE](./LICENSE). The xTools name and logo are not covered by this license.
