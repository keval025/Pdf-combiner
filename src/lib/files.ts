export const ACCEPTED_MIME_TYPES = ['image/jpeg', 'image/png'] as const;
export type AcceptedMimeType = (typeof ACCEPTED_MIME_TYPES)[number];

export const ACCEPT_ATTRIBUTE = '.jpg,.jpeg,.jfif,.png,image/jpeg,image/png';

const EXTENSION_TO_MIME: Record<string, AcceptedMimeType> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  jfif: 'image/jpeg',
  png: 'image/png',
};

/** Resolve a file's image type, falling back to its extension when the browser reports none. */
export function resolveMimeType(file: Pick<File, 'name' | 'type'>): AcceptedMimeType | null {
  if ((ACCEPTED_MIME_TYPES as readonly string[]).includes(file.type)) {
    return file.type as AcceptedMimeType;
  }
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  return EXTENSION_TO_MIME[ext] ?? null;
}

/** Identify the actual image format from magic bytes, independent of name or reported type. */
export function sniffMimeType(bytes: Uint8Array): AcceptedMimeType | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }
  const png = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length >= png.length && png.every((b, i) => bytes[i] === b)) {
    return 'image/png';
  }
  return null;
}

export type ValidationResult = { ok: true } | { ok: false; reason: string };

export function validateFile(
  file: Pick<File, 'name' | 'type' | 'size'>,
  limits: { maxFileSizeBytes: number },
): ValidationResult {
  if (!resolveMimeType(file)) {
    return { ok: false, reason: `${file.name}: only JPG and PNG images are supported` };
  }
  if (file.size === 0) {
    return { ok: false, reason: `${file.name}: file is empty` };
  }
  if (file.size > limits.maxFileSizeBytes) {
    return {
      ok: false,
      reason: `${file.name}: larger than ${formatBytes(limits.maxFileSizeBytes)}`,
    };
  }
  return { ok: true };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(value < 10 ? 1 : 0)} ${units[unit]}`;
}

/** Build a download name from the first image, e.g. "holiday.jpg" -> "holiday.pdf". */
export function pdfFileName(firstImageName: string | undefined): string {
  const base = firstImageName?.replace(/\.[^.]+$/, '').trim();
  return `${base || 'images'}.pdf`;
}
