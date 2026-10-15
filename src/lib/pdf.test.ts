import { PDFDocument } from 'pdf-lib';

import { loadLandscapeJpeg, withOrientation } from '@/test/helpers';

import { computeLayout, ImageDecodeError, imagesToPdf, type PdfOptions } from './pdf';

// 1×1 transparent PNG.
const PNG = Uint8Array.from(
  atob(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  ),
  (c) => c.charCodeAt(0),
);

const fit: PdfOptions = { pageSize: 'fit', orientation: 'auto', margin: 'none' };

async function pageSizes(pdf: Uint8Array) {
  const doc = await PDFDocument.load(pdf);
  return doc.getPages().map((p) => [p.getWidth(), p.getHeight()].map(Math.round));
}

describe('computeLayout', () => {
  it('picks landscape A4 for wide images in auto mode and centres the image', () => {
    const layout = computeLayout(4000, 2000, {
      pageSize: 'a4',
      orientation: 'auto',
      margin: 'small',
    });
    expect(layout.pageWidth).toBeGreaterThan(layout.pageHeight);
    expect(layout.width / layout.height).toBeCloseTo(2);
    expect(layout.x).toBeCloseTo((layout.pageWidth - layout.width) / 2);
    expect(layout.width).toBeLessThanOrEqual(layout.pageWidth - 48);
  });

  it('respects an explicit orientation', () => {
    const layout = computeLayout(4000, 2000, {
      pageSize: 'letter',
      orientation: 'portrait',
      margin: 'none',
    });
    expect([layout.pageWidth, layout.pageHeight]).toEqual([612, 792]);
    expect(layout.width).toBeCloseTo(612);
  });

  it('does not upscale small images', () => {
    const layout = computeLayout(100, 50, { pageSize: 'a4', orientation: 'auto', margin: 'none' });
    expect([layout.width, layout.height]).toEqual([100, 50]);
  });

  it('sizes the page to the image plus margins in fit mode', () => {
    const layout = computeLayout(100, 50, {
      pageSize: 'fit',
      orientation: 'auto',
      margin: 'large',
    });
    expect([layout.pageWidth, layout.pageHeight, layout.x, layout.y]).toEqual([196, 146, 48, 48]);
  });
});

describe('imagesToPdf', () => {
  const jpeg = loadLandscapeJpeg();

  it('creates one page per image, in order', async () => {
    const progress: number[] = [];
    const pdf = await imagesToPdf(
      [
        { name: 'a.jpg', bytes: jpeg },
        { name: 'b.png', bytes: PNG },
      ],
      fit,
      (done) => progress.push(done),
    );

    expect(new TextDecoder().decode(pdf.subarray(0, 5))).toBe('%PDF-');
    expect(await pageSizes(pdf)).toEqual([
      [64, 32],
      [1, 1],
    ]);
    expect(progress).toEqual([1, 2]);
  });

  it('swaps page dimensions for rotated EXIF orientations', async () => {
    const pdf = await imagesToPdf([{ name: 'r.jpg', bytes: withOrientation(jpeg, 6) }], fit);
    expect(await pageSizes(pdf)).toEqual([[32, 64]]);
  });

  it('identifies the file that failed to decode', async () => {
    const bad = { name: 'broken.jpg', bytes: new Uint8Array([1, 2, 3, 4]) };
    await expect(imagesToPdf([bad], fit)).rejects.toThrow(ImageDecodeError);
    await expect(imagesToPdf([bad], fit)).rejects.toThrow(/broken\.jpg/);
  });

  it('requires at least one image', async () => {
    await expect(imagesToPdf([], fit)).rejects.toThrow(/at least one/i);
  });
});
