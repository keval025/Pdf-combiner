import type { ConvertRequest, WorkerResponse } from '@/workers/protocol';

import type { ImageInput, PdfOptions } from './pdf-options';

export interface ConvertOptions {
  onProgress?: (done: number, total: number) => void;
  signal?: AbortSignal;
}

async function readImages(files: readonly File[]): Promise<ImageInput[]> {
  return Promise.all(
    files.map(async (file) => ({
      name: file.name,
      bytes: new Uint8Array(await file.arrayBuffer()),
    })),
  );
}

/**
 * Convert images to a PDF Blob off the main thread. A fresh worker is used per conversion so
 * that aborting can simply terminate it. Falls back to the main thread where workers are missing.
 */
export async function convertToPdf(
  files: readonly File[],
  options: PdfOptions,
  { onProgress, signal }: ConvertOptions = {},
): Promise<Blob> {
  signal?.throwIfAborted();
  const images = await readImages(files);
  signal?.throwIfAborted();

  if (typeof Worker === 'undefined') {
    // Loaded lazily so pdf-lib stays out of the main bundle; the worker has its own copy.
    const { imagesToPdf } = await import('./pdf');
    const pdf = await imagesToPdf(images, options, onProgress);
    return new Blob([pdf as BlobPart], { type: 'application/pdf' });
  }

  const worker = new Worker(new URL('../workers/pdf.worker.ts', import.meta.url), {
    type: 'module',
  });

  return new Promise<Blob>((resolve, reject) => {
    const cleanup = () => {
      worker.terminate();
      signal?.removeEventListener('abort', onAbort);
    };
    const onAbort = () => {
      cleanup();
      reject(signal?.reason ?? new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const message = event.data;
      if (message.type === 'progress') {
        onProgress?.(message.done, message.total);
        return;
      }
      cleanup();
      if (message.type === 'done') {
        resolve(new Blob([message.pdf as BlobPart], { type: 'application/pdf' }));
      } else {
        reject(new Error(message.message));
      }
    };
    worker.onerror = (event) => {
      cleanup();
      reject(new Error(event.message || 'PDF worker crashed'));
    };

    const request: ConvertRequest = { type: 'convert', images, options };
    worker.postMessage(
      request,
      images.map((image) => image.bytes.buffer as ArrayBuffer),
    );
  });
}
