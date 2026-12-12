// Runs Ghostscript (served by xTools, see vite.config.vendor.ts) away from the page.
interface CompressRequest {
  input: Uint8Array
  quality: string
  ghostscriptUrl: string
}

addEventListener('message', async ({ data }: MessageEvent<CompressRequest>) => {
  const { input, quality, ghostscriptUrl } = data;
  try {
    const { default: createGhostscript } = await import(/* @vite-ignore */ `${ghostscriptUrl}/gs-module.js`);
    const gs = await createGhostscript({
      locateFile: (fileName: string) => `${ghostscriptUrl}/${fileName}`,
      print: () => {},
      printErr: () => {},
      noInitialRun: true,
    });
    gs.FS.writeFile('input.pdf', input);
    const exitCode = gs.callMain([
      '-sDEVICE=pdfwrite',
      '-dCompatibilityLevel=1.5',
      `-dPDFSETTINGS=/${quality}`,
      '-dDetectDuplicateImages=true',
      '-dNOPAUSE',
      '-dQUIET',
      '-dBATCH',
      '-sOutputFile=output.pdf',
      'input.pdf',
    ]);
    if (exitCode !== 0) {
      throw new Error(`Ghostscript stopped with code ${exitCode}`);
    }
    const output: Uint8Array = gs.FS.readFile('output.pdf');
    postMessage({ output }, { transfer: [output.buffer] });
  }
  catch (err) {
    postMessage({ error: err instanceof Error ? err.message : String(err) });
  }
});
