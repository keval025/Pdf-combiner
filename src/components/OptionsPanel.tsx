'use client';

import type { Margin, PageOrientation, PageSize, PdfOptions } from '@/lib/pdf-options';

interface OptionsPanelProps {
  value: PdfOptions;
  onChange: (value: PdfOptions) => void;
  disabled?: boolean;
}

const PAGE_SIZES: { value: PageSize; label: string }[] = [
  { value: 'a4', label: 'A4' },
  { value: 'letter', label: 'US Letter' },
  { value: 'fit', label: 'Fit to image' },
];

const ORIENTATIONS: { value: PageOrientation; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'portrait', label: 'Portrait' },
  { value: 'landscape', label: 'Landscape' },
];

const MARGINS: { value: Margin; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'small', label: 'Small' },
  { value: 'large', label: 'Large' },
];

const selectClass =
  'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-60';

export function OptionsPanel({ value, onChange, disabled = false }: OptionsPanelProps) {
  return (
    <fieldset className="grid gap-4 sm:grid-cols-3" disabled={disabled}>
      <legend className="sr-only">PDF options</legend>
      <label className="text-sm font-medium text-slate-700">
        Page size
        <select
          className={selectClass}
          value={value.pageSize}
          onChange={(e) => onChange({ ...value, pageSize: e.target.value as PageSize })}
        >
          {PAGE_SIZES.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium text-slate-700">
        Orientation
        <select
          className={selectClass}
          value={value.orientation}
          // Orientation is derived from the image when the page fits the image.
          disabled={disabled || value.pageSize === 'fit'}
          onChange={(e) => onChange({ ...value, orientation: e.target.value as PageOrientation })}
        >
          {ORIENTATIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium text-slate-700">
        Margin
        <select
          className={selectClass}
          value={value.margin}
          onChange={(e) => onChange({ ...value, margin: e.target.value as Margin })}
        >
          {MARGINS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
    </fieldset>
  );
}
