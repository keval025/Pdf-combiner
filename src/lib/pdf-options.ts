// Kept free of pdf-lib imports so UI code can use these without pulling pdf-lib into the
// main bundle; PDF generation itself runs in a web worker.

export type PageSize = 'fit' | 'a4' | 'letter';
export type PageOrientation = 'auto' | 'portrait' | 'landscape';
export type Margin = 'none' | 'small' | 'large';

export interface PdfOptions {
  pageSize: PageSize;
  orientation: PageOrientation;
  margin: Margin;
}

export const DEFAULT_PDF_OPTIONS: PdfOptions = {
  pageSize: 'a4',
  orientation: 'auto',
  margin: 'small',
};

export interface ImageInput {
  name: string;
  bytes: Uint8Array;
}
