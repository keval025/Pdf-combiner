import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { expect, test } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';

const fixture = path.join(__dirname, '..', 'fixtures', 'landscape.jpg');

test('converts uploaded JPGs into a downloadable PDF', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'JPG to PDF' })).toBeVisible();

  const jpeg = await readFile(fixture);
  await page.getByTestId('file-input').setInputFiles([
    { name: 'first.jpg', mimeType: 'image/jpeg', buffer: jpeg },
    { name: 'second.jpg', mimeType: 'image/jpeg', buffer: jpeg },
  ]);

  await expect(
    page.getByRole('list', { name: 'Selected images' }).getByRole('listitem'),
  ).toHaveCount(2);
  await page.getByLabel('Page size').selectOption('fit');
  await page.getByRole('button', { name: 'Convert 2 images to PDF' }).click();

  const downloadLink = page.getByRole('link', { name: /Download first\.pdf/ });
  await expect(downloadLink).toBeVisible();

  const downloadPromise = page.waitForEvent('download');
  await downloadLink.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('first.pdf');

  const pdf = await readFile(await download.path());
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
  expect((await PDFDocument.load(pdf)).getPageCount()).toBe(2);
});

test('rejects unsupported files', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('file-input').setInputFiles({
    name: 'notes.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('hello'),
  });
  await expect(page.getByRole('alert').filter({ hasText: 'notes.txt' })).toContainText(
    'only JPG and PNG images are supported',
  );
});

test('sends security headers', async ({ request }) => {
  const response = await request.get('/');
  expect(response.headers()['x-content-type-options']).toBe('nosniff');
  expect(response.headers()['x-frame-options']).toBe('DENY');
  expect(response.headers()['x-powered-by']).toBeUndefined();
});
