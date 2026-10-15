/// <reference lib="webworker" />
import { imagesToPdf } from '@/lib/pdf';

import type { ConvertRequest, WorkerResponse } from './protocol';

declare const self: DedicatedWorkerGlobalScope;

function post(message: WorkerResponse, transfer: Transferable[] = []) {
  self.postMessage(message, transfer);
}

self.onmessage = async (event: MessageEvent<ConvertRequest>) => {
  const { images, options } = event.data;
  try {
    const pdf = await imagesToPdf(images, options, (done, total) =>
      post({ type: 'progress', done, total }),
    );
    post({ type: 'done', pdf }, [pdf.buffer]);
  } catch (error) {
    post({ type: 'error', message: error instanceof Error ? error.message : String(error) });
  }
};
