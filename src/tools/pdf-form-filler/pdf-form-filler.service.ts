import { PDFCheckBox, PDFDocument, PDFDropdown, PDFOptionList, PDFRadioGroup, PDFTextField } from '@cantoo/pdf-lib';

export type FormFieldValue = string | boolean;

export interface FormField {
  name: string
  type: 'text' | 'checkbox' | 'choice'
  value: FormFieldValue
  options: string[]
  multiline: boolean
  readOnly: boolean
}

export async function readFormFields(file: File): Promise<FormField[]> {
  const pdf = await PDFDocument.load(await file.arrayBuffer());
  return pdf.getForm().getFields().flatMap((field): FormField[] => {
    const base = { name: field.getName(), readOnly: field.isReadOnly(), options: [] as string[], multiline: false };
    if (field instanceof PDFTextField) {
      return [{ ...base, type: 'text', value: field.getText() ?? '', multiline: field.isMultiline() }];
    }
    if (field instanceof PDFCheckBox) {
      return [{ ...base, type: 'checkbox', value: field.isChecked() }];
    }
    if (field instanceof PDFDropdown || field instanceof PDFOptionList) {
      return [{ ...base, type: 'choice', value: field.getSelected()[0] ?? '', options: field.getOptions() }];
    }
    if (field instanceof PDFRadioGroup) {
      return [{ ...base, type: 'choice', value: field.getSelected() ?? '', options: field.getOptions() }];
    }
    // Signatures and buttons cannot be filled in here.
    return [];
  });
}

export async function fillForm(file: File, values: Record<string, FormFieldValue>, flatten: boolean): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(await file.arrayBuffer());
  const form = pdf.getForm();
  for (const [name, value] of Object.entries(values)) {
    const field = form.getField(name);
    if (field.isReadOnly()) {
      continue;
    }
    if (field instanceof PDFTextField) {
      field.setText(String(value));
    }
    else if (field instanceof PDFCheckBox) {
      value ? field.check() : field.uncheck();
    }
    else if ((field instanceof PDFDropdown || field instanceof PDFOptionList || field instanceof PDFRadioGroup) && value) {
      field.select(String(value));
    }
  }
  if (flatten) {
    form.flatten();
  }
  return pdf.save();
}
