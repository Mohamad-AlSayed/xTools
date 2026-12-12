// @vitest-environment node
import { PDFDocument } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';
import { fillForm, readFormFields } from './pdf-form-filler.service';

async function createForm() {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage();
  const form = pdf.getForm();
  form.createTextField('name').addToPage(page, { x: 10, y: 700 });
  form.createCheckBox('agree').addToPage(page, { x: 10, y: 650 });
  const country = form.createDropdown('country');
  country.addOptions(['Germany', 'Syria']);
  country.addToPage(page, { x: 10, y: 600 });
  const bytes = await pdf.save();
  return { arrayBuffer: async () => bytes.slice().buffer } as File;
}

describe('pdf-form-filler', () => {
  it('lists the fields and fills them in', async () => {
    const file = await createForm();
    expect((await readFormFields(file)).map(({ name, type, options }) => [name, type, options])).to.eql([
      ['name', 'text', []],
      ['agree', 'checkbox', []],
      ['country', 'choice', ['Germany', 'Syria']],
    ]);

    const filled = await fillForm(file, { name: 'Sam', agree: true, country: 'Syria' }, false);
    const filledFile = { arrayBuffer: async () => filled.slice().buffer } as File;
    expect((await readFormFields(filledFile)).map(field => field.value)).to.eql(['Sam', true, 'Syria']);
  });

  it('removes the fields when flattening', async () => {
    const flat = await PDFDocument.load(await fillForm(await createForm(), { name: 'Sam' }, true));
    expect(flat.getForm().getFields()).to.eql([]);
  });
});
