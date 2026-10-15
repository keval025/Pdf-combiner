import { formatBytes, pdfFileName, resolveMimeType, sniffMimeType, validateFile } from './files';

describe('resolveMimeType', () => {
  it('trusts a supported reported type', () => {
    expect(resolveMimeType({ name: 'x', type: 'image/png' })).toBe('image/png');
  });

  it('falls back to the extension', () => {
    expect(resolveMimeType({ name: 'photo.JPEG', type: '' })).toBe('image/jpeg');
    expect(resolveMimeType({ name: 'scan.jfif', type: '' })).toBe('image/jpeg');
  });

  it('rejects other formats', () => {
    expect(resolveMimeType({ name: 'anim.gif', type: 'image/gif' })).toBeNull();
  });
});

describe('sniffMimeType', () => {
  it('detects JPEG and PNG signatures', () => {
    expect(sniffMimeType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe('image/jpeg');
    expect(sniffMimeType(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe(
      'image/png',
    );
    expect(sniffMimeType(new Uint8Array([0x47, 0x49, 0x46]))).toBeNull();
  });
});

describe('validateFile', () => {
  const limits = { maxFileSizeBytes: 1000 };

  it('accepts a valid image', () => {
    expect(validateFile({ name: 'a.jpg', type: 'image/jpeg', size: 10 }, limits)).toEqual({
      ok: true,
    });
  });

  it.each([
    [{ name: 'a.gif', type: 'image/gif', size: 10 }, /only JPG and PNG/],
    [{ name: 'a.jpg', type: 'image/jpeg', size: 0 }, /empty/],
    [{ name: 'a.jpg', type: 'image/jpeg', size: 1001 }, /larger than/],
  ])('rejects %o', (file, reason) => {
    const result = validateFile(file, limits);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reason).toMatch(reason);
  });
});

describe('formatBytes', () => {
  it.each([
    [512, '512 B'],
    [1536, '1.5 KB'],
    [25 * 1024 * 1024, '25 MB'],
  ])('%i -> %s', (bytes, expected) => {
    expect(formatBytes(bytes)).toBe(expected);
  });
});

describe('pdfFileName', () => {
  it('derives the name from the first image', () => {
    expect(pdfFileName('holiday.photo.jpg')).toBe('holiday.photo.pdf');
    expect(pdfFileName(undefined)).toBe('images.pdf');
    expect(pdfFileName('.jpg')).toBe('images.pdf');
  });
});
