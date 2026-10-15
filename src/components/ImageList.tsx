'use client';

import { formatBytes } from '@/lib/files';

export interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
}

interface ImageListProps {
  items: readonly ImageItem[];
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
}

const buttonClass =
  'rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:pointer-events-none disabled:opacity-30';

export function ImageList({ items, onMove, onRemove, disabled = false }: ImageListProps) {
  if (items.length === 0) return null;

  return (
    <ol
      className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white"
      aria-label="Selected images"
    >
      {items.map((item, index) => (
        <li key={item.id} className="flex items-center gap-3 p-3">
          <span className="w-6 text-right text-sm tabular-nums text-slate-400">{index + 1}</span>
          {/* Local object URL preview; next/image adds nothing here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.previewUrl}
            alt=""
            className="h-14 w-14 shrink-0 rounded-md border border-slate-200 object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-900">{item.file.name}</p>
            <p className="text-xs text-slate-500">{formatBytes(item.file.size)}</p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className={buttonClass}
              onClick={() => onMove(index, -1)}
              disabled={disabled || index === 0}
              aria-label={`Move ${item.file.name} up`}
            >
              ↑
            </button>
            <button
              type="button"
              className={buttonClass}
              onClick={() => onMove(index, 1)}
              disabled={disabled || index === items.length - 1}
              aria-label={`Move ${item.file.name} down`}
            >
              ↓
            </button>
            <button
              type="button"
              className={buttonClass}
              onClick={() => onRemove(item.id)}
              disabled={disabled}
              aria-label={`Remove ${item.file.name}`}
            >
              ✕
            </button>
          </div>
        </li>
      ))}
    </ol>
  );
}
