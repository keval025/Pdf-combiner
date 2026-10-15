'use client';

import { useId, useRef, useState, type DragEvent } from 'react';

import { ACCEPT_ATTRIBUTE } from '@/lib/files';

interface DropzoneProps {
  onFiles: (files: File[]) => void;
  disabled?: boolean;
  hint?: string;
}

export function Dropzone({ onFiles, disabled = false, hint }: DropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    const files = Array.from(event.dataTransfer.files);
    if (files.length > 0) onFiles(files);
  };

  return (
    <label
      htmlFor={inputId}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={[
        'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors',
        'focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2',
        dragging
          ? 'border-blue-500 bg-blue-50'
          : 'border-slate-300 bg-white hover:border-slate-400',
        disabled ? 'cursor-not-allowed opacity-60' : '',
      ].join(' ')}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-10 w-10 text-slate-400"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 16V4m0 0-4 4m4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
        />
      </svg>
      <span className="text-base font-medium text-slate-800">
        Drop images here or <span className="text-blue-600 underline">browse</span>
      </span>
      {hint && <span className="text-sm text-slate-500">{hint}</span>}
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        multiple
        accept={ACCEPT_ATTRIBUTE}
        disabled={disabled}
        className="sr-only"
        data-testid="file-input"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          if (files.length > 0) onFiles(files);
          // Allow selecting the same file again.
          if (inputRef.current) inputRef.current.value = '';
        }}
      />
    </label>
  );
}
