import { readFileSync } from 'node:fs';
import path from 'node:path';

/** 64×32 JPEG (landscape) produced by a real browser encoder. */
export function loadLandscapeJpeg(): Uint8Array {
  return new Uint8Array(readFileSync(path.join(process.cwd(), 'tests/fixtures/landscape.jpg')));
}

/** Build an APP1 EXIF segment containing only an Orientation tag. */
export function exifSegment(orientation: number, littleEndian = false): Uint8Array {
  const tiff = new DataView(new ArrayBuffer(8 + 2 + 12 + 4));
  tiff.setUint16(0, littleEndian ? 0x4949 : 0x4d4d);
  tiff.setUint16(2, 0x002a, littleEndian);
  tiff.setUint32(4, 8, littleEndian); // IFD0 offset
  tiff.setUint16(8, 1, littleEndian); // one entry
  tiff.setUint16(10, 0x0112, littleEndian); // Orientation
  tiff.setUint16(12, 3, littleEndian); // SHORT
  tiff.setUint32(14, 1, littleEndian); // count
  tiff.setUint16(18, orientation, littleEndian);
  tiff.setUint32(22, 0, littleEndian); // no next IFD

  const payload = new Uint8Array([0x45, 0x78, 0x69, 0x66, 0, 0, ...new Uint8Array(tiff.buffer)]);
  const length = payload.length + 2;
  return new Uint8Array([0xff, 0xe1, length >> 8, length & 0xff, ...payload]);
}

/** Insert an EXIF orientation segment directly after a JPEG's SOI marker. */
export function withOrientation(jpeg: Uint8Array, orientation: number, littleEndian = false) {
  return new Uint8Array([
    ...jpeg.subarray(0, 2),
    ...exifSegment(orientation, littleEndian),
    ...jpeg.subarray(2),
  ]);
}
