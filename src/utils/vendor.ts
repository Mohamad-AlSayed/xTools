declare const __VENDOR_PATHS__: {
  tesseractWorker: string
  tesseractCore: string
  tesseractLanguages: string
  ghostscript: string
  backgroundRemoval: string
};

// Absolute URLs of the runtime files that xTools serves itself, see vite.config.vendor.ts.
export function getVendorUrl(name: keyof typeof __VENDOR_PATHS__) {
  return new URL(import.meta.env.BASE_URL + __VENDOR_PATHS__[name], window.location.origin).href;
}
