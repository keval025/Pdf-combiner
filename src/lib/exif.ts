/** EXIF orientation values 1–8. 1 is "as stored"; 5–8 swap width and height. */
export type Orientation = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/**
 * Read the EXIF orientation tag from a JPEG without decoding the image.
 * Returns 1 when the file is not a JPEG, has no EXIF block, or the block is malformed.
 */
export function readJpegOrientation(bytes: Uint8Array): Orientation {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.byteLength < 4 || view.getUint16(0) !== 0xffd8) return 1;

  let offset = 2;
  while (offset + 4 <= view.byteLength) {
    const marker = view.getUint16(offset);
    // Start of scan / end of image: no more metadata segments follow.
    if (marker === 0xffda || marker === 0xffd9) return 1;
    if ((marker & 0xff00) !== 0xff00) return 1;
    const segmentLength = view.getUint16(offset + 2);
    if (segmentLength < 2) return 1;
    if (marker === 0xffe1) {
      const orientation = readExifSegment(view, offset + 4, segmentLength - 2);
      // APP1 may also hold XMP; keep scanning if this one wasn't EXIF.
      if (orientation !== null) return orientation;
    }
    offset += 2 + segmentLength;
  }
  return 1;
}

function readExifSegment(view: DataView, start: number, length: number): Orientation | null {
  const end = Math.min(start + length, view.byteLength);
  // "Exif\0\0"
  if (start + 6 > end || view.getUint32(start) !== 0x45786966 || view.getUint16(start + 4) !== 0) {
    return null;
  }
  const tiff = start + 6;
  if (tiff + 8 > end) return 1;
  const byteOrder = view.getUint16(tiff);
  if (byteOrder !== 0x4949 && byteOrder !== 0x4d4d) return 1;
  const little = byteOrder === 0x4949;
  if (view.getUint16(tiff + 2, little) !== 0x002a) return 1;

  const ifd0 = tiff + view.getUint32(tiff + 4, little);
  if (ifd0 + 2 > end) return 1;
  const entries = view.getUint16(ifd0, little);
  for (let i = 0; i < entries; i++) {
    const entry = ifd0 + 2 + i * 12;
    if (entry + 12 > end) return 1;
    if (view.getUint16(entry, little) === 0x0112) {
      const value = view.getUint16(entry + 8, little);
      return value >= 1 && value <= 8 ? (value as Orientation) : 1;
    }
  }
  return 1;
}

export function swapsDimensions(orientation: Orientation): boolean {
  return orientation >= 5;
}

type Affine = readonly [number, number, number, number, number, number];

/**
 * For each orientation, display coords (s, t) as affine functions of stored image coords (u, v),
 * all in PDF unit space (origin bottom-left): s = su*u + sv*v + s0, t = tu*u + tv*v + t0.
 */
const ORIENTATION_MAPS: Record<Orientation, Affine> = {
  1: [1, 0, 0, 0, 1, 0],
  2: [-1, 0, 1, 0, 1, 0],
  3: [-1, 0, 1, 0, -1, 1],
  4: [1, 0, 0, 0, -1, 1],
  5: [0, -1, 1, -1, 0, 1],
  6: [0, 1, 0, -1, 0, 1],
  7: [0, 1, 0, 1, 0, 0],
  8: [0, -1, 1, 1, 0, 0],
};

/**
 * PDF `cm` matrix [a b c d e f] that draws an image XObject (which occupies the unit square)
 * so that its correctly oriented version fills the rectangle (x, y, width, height).
 */
export function orientationMatrix(
  orientation: Orientation,
  rect: { x: number; y: number; width: number; height: number },
): [number, number, number, number, number, number] {
  const [su, sv, s0, tu, tv, t0] = ORIENTATION_MAPS[orientation];
  const { x, y, width: w, height: h } = rect;
  return [w * su, h * tu, w * sv, h * tv, x + w * s0, y + h * t0];
}
