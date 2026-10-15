import type { ImageInput, PdfOptions } from '@/lib/pdf-options';

export interface ConvertRequest {
  type: 'convert';
  images: ImageInput[];
  options: PdfOptions;
}

export type WorkerResponse =
  | { type: 'progress'; done: number; total: number }
  | { type: 'done'; pdf: Uint8Array }
  | { type: 'error'; message: string };
