export function readPositiveNumber(raw: string | undefined, fallback: number): number {
  if (raw == null || raw.trim() === '') return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) {
    console.warn(`Ignoring invalid numeric env value "${raw}", using ${fallback}`);
    return fallback;
  }
  return value;
}

// NEXT_PUBLIC_* vars must be referenced literally so Next.js can inline them at build time.
export const config = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  maxFileSizeBytes: readPositiveNumber(process.env.NEXT_PUBLIC_MAX_FILE_SIZE_MB, 25) * 1024 * 1024,
  maxFiles: Math.floor(readPositiveNumber(process.env.NEXT_PUBLIC_MAX_FILES, 100)),
} as const;
