'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { config } from '@/lib/config';
import { formatBytes, pdfFileName, validateFile } from '@/lib/files';
import { DEFAULT_PDF_OPTIONS, type PdfOptions } from '@/lib/pdf-options';
import { convertToPdf } from '@/lib/pdf-client';

import { Dropzone } from './Dropzone';
import { ImageList, type ImageItem } from './ImageList';
import { OptionsPanel } from './OptionsPanel';

type Status =
  | { kind: 'idle' }
  | { kind: 'converting'; done: number; total: number }
  | { kind: 'ready'; url: string; fileName: string; size: number }
  | { kind: 'error'; message: string };

let nextId = 0;

export function Converter() {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [options, setOptions] = useState<PdfOptions>(DEFAULT_PDF_OPTIONS);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [rejections, setRejections] = useState<string[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  // Keep the latest values reachable from the unmount cleanup.
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const statusRef = useRef(status);
  statusRef.current = status;

  useEffect(
    () => () => {
      abortRef.current?.abort();
      itemsRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      if (statusRef.current.kind === 'ready') URL.revokeObjectURL(statusRef.current.url);
    },
    [],
  );

  // Any change to the inputs invalidates a previously generated PDF.
  const resetResult = useCallback(() => {
    setStatus((current) => {
      if (current.kind === 'ready') URL.revokeObjectURL(current.url);
      return current.kind === 'converting' ? current : { kind: 'idle' };
    });
  }, []);

  const addFiles = (files: File[]) => {
    const rejected: string[] = [];
    const accepted: ImageItem[] = [];
    const room = config.maxFiles - items.length;

    for (const file of files) {
      const result = validateFile(file, config);
      if (!result.ok) {
        rejected.push(result.reason);
      } else if (accepted.length >= room) {
        rejected.push(`${file.name}: limit of ${config.maxFiles} images reached`);
      } else {
        accepted.push({ id: `img-${nextId++}`, file, previewUrl: URL.createObjectURL(file) });
      }
    }

    setRejections(rejected);
    if (accepted.length > 0) {
      setItems((current) => [...current, ...accepted]);
      resetResult();
    }
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    setItems((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target]!, next[index]!];
      return next;
    });
    resetResult();
  };

  const removeItem = (id: string) => {
    setItems((current) => {
      const item = current.find((i) => i.id === id);
      if (item) URL.revokeObjectURL(item.previewUrl);
      return current.filter((i) => i.id !== id);
    });
    resetResult();
  };

  const clearAll = () => {
    items.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setItems([]);
    setRejections([]);
    resetResult();
  };

  const convert = async () => {
    if (items.length === 0) return;
    resetResult();
    const controller = new AbortController();
    abortRef.current = controller;
    setStatus({ kind: 'converting', done: 0, total: items.length });

    try {
      const blob = await convertToPdf(
        items.map((i) => i.file),
        options,
        {
          signal: controller.signal,
          onProgress: (done, total) => setStatus({ kind: 'converting', done, total }),
        },
      );
      setStatus({
        kind: 'ready',
        url: URL.createObjectURL(blob),
        fileName: pdfFileName(items[0]?.file.name),
        size: blob.size,
      });
    } catch (error) {
      if (controller.signal.aborted) {
        setStatus({ kind: 'idle' });
      } else {
        console.error(error);
        setStatus({
          kind: 'error',
          message: error instanceof Error ? error.message : 'Something went wrong',
        });
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
    }
  };

  const converting = status.kind === 'converting';

  return (
    <div className="space-y-6">
      <Dropzone
        onFiles={addFiles}
        disabled={converting}
        hint={`JPG or PNG · up to ${formatBytes(config.maxFileSizeBytes)} each · max ${config.maxFiles} images`}
      />

      {rejections.length > 0 && (
        <ul role="alert" className="space-y-1 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          {rejections.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      )}

      <ImageList items={items} onMove={moveItem} onRemove={removeItem} disabled={converting} />

      {items.length > 0 && (
        <>
          <OptionsPanel
            value={options}
            onChange={(next) => {
              setOptions(next);
              resetResult();
            }}
            disabled={converting}
          />

          <div className="flex flex-wrap items-center gap-3">
            {converting ? (
              <button
                type="button"
                onClick={() => abortRef.current?.abort()}
                className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            ) : (
              <button
                type="button"
                onClick={convert}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Convert {items.length} {items.length === 1 ? 'image' : 'images'} to PDF
              </button>
            )}

            {status.kind === 'ready' && (
              <a
                href={status.url}
                download={status.fileName}
                className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
              >
                Download {status.fileName} ({formatBytes(status.size)})
              </a>
            )}

            <button
              type="button"
              onClick={clearAll}
              disabled={converting}
              className="ml-auto text-sm text-slate-500 hover:text-slate-900 disabled:opacity-50"
            >
              Clear all
            </button>
          </div>
        </>
      )}

      <p aria-live="polite" className="text-sm text-slate-600">
        {status.kind === 'converting' && `Converting… ${status.done} of ${status.total}`}
        {status.kind === 'ready' && 'Your PDF is ready.'}
      </p>
      {status.kind === 'error' && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">
          {status.message}
        </p>
      )}
    </div>
  );
}
