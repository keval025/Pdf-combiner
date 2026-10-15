import { loadLandscapeJpeg, withOrientation } from '@/test/helpers';

import { orientationMatrix, readJpegOrientation, type Orientation } from './exif';

describe('readJpegOrientation', () => {
  const jpeg = loadLandscapeJpeg();

  it('returns 1 for a JPEG without EXIF', () => {
    expect(readJpegOrientation(jpeg)).toBe(1);
  });

  it.each([1, 2, 3, 4, 5, 6, 7, 8])('reads orientation %i (big-endian)', (o) => {
    expect(readJpegOrientation(withOrientation(jpeg, o))).toBe(o);
  });

  it('reads little-endian EXIF', () => {
    expect(readJpegOrientation(withOrientation(jpeg, 6, true))).toBe(6);
  });

  it('ignores out-of-range values', () => {
    expect(readJpegOrientation(withOrientation(jpeg, 42))).toBe(1);
  });

  it('returns 1 for non-JPEG and truncated input', () => {
    expect(readJpegOrientation(new Uint8Array([0x89, 0x50, 0x4e, 0x47]))).toBe(1);
    expect(readJpegOrientation(withOrientation(jpeg, 6).subarray(0, 12))).toBe(1);
    expect(readJpegOrientation(new Uint8Array())).toBe(1);
  });
});

describe('orientationMatrix', () => {
  // Apply [a b c d e f] to a point in the image's unit square.
  const apply = (
    [a, b, c, d, e, f]: readonly [number, number, number, number, number, number],
    u: number,
    v: number,
  ) => [a * u + c * v + e, b * u + d * v + f];
  const rect = { x: 10, y: 20, width: 200, height: 100 };

  it.each([1, 2, 3, 4, 5, 6, 7, 8] as Orientation[])(
    'orientation %i maps the unit square exactly onto the target rect',
    (o) => {
      const m = orientationMatrix(o, rect);
      const corners = [apply(m, 0, 0), apply(m, 1, 0), apply(m, 0, 1), apply(m, 1, 1)];
      const xs = corners.map(([x]) => x).sort((p, q) => p! - q!);
      const ys = corners.map(([, y]) => y).sort((p, q) => p! - q!);
      expect([xs[0], xs[3]]).toEqual([10, 210]);
      expect([ys[0], ys[3]]).toEqual([20, 120]);
    },
  );

  it('rotates 90° clockwise for orientation 6 (stored top-left lands top-right)', () => {
    // Stored top-left in PDF unit space is (0, 1).
    expect(apply(orientationMatrix(6, rect), 0, 1)).toEqual([210, 120]);
  });

  it('rotates 90° counter-clockwise for orientation 8 (stored top-left lands bottom-left)', () => {
    expect(apply(orientationMatrix(8, rect), 0, 1)).toEqual([10, 20]);
  });
});
