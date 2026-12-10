import { z } from "zod";
import {
  ACCEPTED_IMAGE_TYPES,
  BUDGET_OPTIONS,
  CONTACT_METHODS,
  MAX_FILES,
  MAX_FILE_BYTES,
  SERVICE_OPTIONS,
} from "./site";

// Used by BOTH the browser (instant feedback) and the Server Actions (the real check).

const text = (label: string, min: number, max: number) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(min, `${label} is required`)
    .max(max, `${label} must be ${max} characters or fewer`);

export const quoteSchema = z.object({
  name: text("Name", 2, 100),
  phone: text("Phone", 7, 30).regex(/^[0-9+().\-\s]{7,30}$/, "Enter a valid phone number"),
  email: z.email("Enter a valid email address").max(254),
  service: z.enum(SERVICE_OPTIONS, { error: "Choose a service" }),
  description: text("Project description", 10, 4000),
  budget: z.enum(BUDGET_OPTIONS).optional().or(z.literal("").transform(() => undefined)),
  contactMethod: z.enum(CONTACT_METHODS).optional().or(z.literal("").transform(() => undefined)),
  website: z.string().max(0).optional(), // honeypot: real people leave this empty
});
export type QuoteInput = z.infer<typeof quoteSchema>;

export const reviewSchema = z.object({
  customerName: text("Name", 2, 80),
  location: z.string().trim().max(80).optional(),
  rating: z.coerce.number({ error: "Choose a star rating" }).int().min(1, "Choose a star rating").max(5),
  message: text("Review", 10, 1500),
  website: z.string().max(0).optional(),
});
export type ReviewInput = z.infer<typeof reviewSchema>;

export function validatePhotos(files: File[]): string | null {
  const real = files.filter((f) => f.size > 0);
  if (real.length > MAX_FILES) return `You can upload up to ${MAX_FILES} photos.`;
  for (const f of real) {
    if (!(ACCEPTED_IMAGE_TYPES as readonly string[]).includes(f.type))
      return `"${f.name}" isn't a supported image. Use JPG, PNG or WebP.`;
    if (f.size > MAX_FILE_BYTES) return `"${f.name}" is larger than 5MB.`;
  }
  return null;
}

export type FieldErrors = Record<string, string>;

export function flattenErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export type ActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: FieldErrors };
