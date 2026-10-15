import {
  concatTransformationMatrix,
  drawObject,
  PDFDocument,
  type PDFImage,
  popGraphicsState,
  pushGraphicsState,
} from 'pdf-lib';

import { orientationMatrix, readJpegOrientation, swapsDimensions, type Orientation } from './exif';
import { sniffMimeType } from './files';
import {
  DEFAULT_PDF_OPTIONS,
  type ImageInput,
  type Margin,
  type PageSize,
  type PdfOptions,
} from './pdf-options';

export * from './pdf-options';

// Portrait dimensions in PDF points (1/72 inch).
const PAGE_DIMENSIONS: Record<Exclude<PageSize, 'fit'>, readonly [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
};

const MARGINS: Record<Margin, number> = { none: 0, small: 24, large: 48 };

export class ImageDecodeError extends Error {
  constructor(
    public readonly fileName: string,
    cause?: unknown,
  ) {
    super(`Could not read "${fileName}" as a JPG or PNG image`, { cause });
    this.name = 'ImageDecodeError';
  }
}

export interface Layout {
  pageWidth: number;
  pageHeight: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Compute the page size and the centred, aspect-preserving image rectangle on it. */
export function computeLayout(
  imageWidth: number,
  imageHeight: number,
  options: PdfOptions,
): Layout {
  const margin = MARGINS[options.margin];

  if (options.pageSize === 'fit') {
    return {
      pageWidth: imageWidth + margin * 2,
      pageHeight: imageHeight + margin * 2,
      x: margin,
      y: margin,
      width: imageWidth,
      height: imageHeight,
    };
  }

  const [short, long] = PAGE_DIMENSIONS[options.pageSize];
  const landscape =
    options.orientation === 'landscape' ||
    (options.orientation === 'auto' && imageWidth > imageHeight);
  const pageWidth = landscape ? long : short;
  const pageHeight = landscape ? short : long;

  // Never upscale small images beyond their natural size.
  const scale = Math.min(
    (pageWidth - margin * 2) / imageWidth,
    (pageHeight - margin * 2) / imageHeight,
    1,
  );
  const width = imageWidth * scale;
  const height = imageHeight * scale;

  return {
    pageWidth,
    pageHeight,
    x: (pageWidth - width) / 2,
    y: (pageHeight - height) / 2,
    width,
    height,
  };
}

async function embedImage(
  doc: PDFDocument,
  image: ImageInput,
): Promise<{ embedded: PDFImage; orientation: Orientation }> {
  try {
    switch (sniffMimeType(image.bytes)) {
      case 'image/jpeg':
        return {
          embedded: await doc.embedJpg(image.bytes),
          orientation: readJpegOrientation(image.bytes),
        };
      case 'image/png':
        return { embedded: await doc.embedPng(image.bytes), orientation: 1 };
      default:
        throw new Error('Unrecognised image signature');
    }
  } catch (error) {
    throw new ImageDecodeError(image.name, error);
  }
}

/**
 * Combine images into a single PDF, one image per page, honouring JPEG EXIF orientation.
 * JPEGs are embedded as-is (no re-encoding), so there is no quality loss.
 */
export async function imagesToPdf(
  images: readonly ImageInput[],
  options: PdfOptions = DEFAULT_PDF_OPTIONS,
  onProgress?: (done: number, total: number) => void,
): Promise<Uint8Array> {
  if (images.length === 0) throw new Error('At least one image is required');

  const doc = await PDFDocument.create();
  doc.setProducer('JPG to PDF');
  doc.setCreator('JPG to PDF');
  doc.setTitle(images[0]!.name.replace(/\.[^.]+$/, ''));

  for (const [index, image] of images.entries()) {
    const { embedded, orientation } = await embedImage(doc, image);

    const swap = swapsDimensions(orientation);
    const layout = computeLayout(
      swap ? embedded.height : embedded.width,
      swap ? embedded.width : embedded.height,
      options,
    );

    // pdf-lib's drawImage only supports rotation, so draw the XObject with a full transform
    // matrix to also handle the mirrored EXIF orientations.
    const page = doc.addPage([layout.pageWidth, layout.pageHeight]);
    const xObjectName = page.node.newXObject('Image', embedded.ref);
    page.pushOperators(
      pushGraphicsState(),
      concatTransformationMatrix(...orientationMatrix(orientation, layout)),
      drawObject(xObjectName),
      popGraphicsState(),
    );

    onProgress?.(index + 1, images.length);
  }

  return doc.save();
}
