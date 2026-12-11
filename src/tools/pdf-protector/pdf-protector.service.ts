import { PDFDocument } from '@cantoo/pdf-lib';

export async function protectPdf(file: File, password: string): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(await file.arrayBuffer());
  pdf.encrypt({ userPassword: password, ownerPassword: password, algorithm: 'AES-256' });
  return pdf.save();
}
