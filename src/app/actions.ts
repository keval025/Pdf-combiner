"use server";

import { headers } from "next/headers";
import { notifyOwner } from "@/lib/email";
import { rateLimited } from "@/lib/rate-limit";
import { MAX_FILES } from "@/lib/site";
import { getSupabase } from "@/lib/supabase";
import {
  flattenErrors,
  quoteSchema,
  reviewSchema,
  validatePhotos,
  type ActionResult,
} from "@/lib/validation";

const HOUR = 60 * 60 * 1000;
const GENERIC_ERROR = "Something went wrong on our end. Please try again, or call us instead.";

async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

const str = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
};

// Check the real file signature, not just the (spoofable) browser-reported type.
async function sniffImage(file: File): Promise<{ ext: string; type: string } | null> {
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", type: "image/jpeg" };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: "png", type: "image/png" };
  const tag = (o: number) => String.fromCharCode(...b.slice(o, o + 4));
  if (tag(0) === "RIFF" && tag(8) === "WEBP") return { ext: "webp", type: "image/webp" };
  return null;
}

export async function submitQuote(formData: FormData): Promise<ActionResult> {
  // Honeypot: bots fill the hidden field. Pretend it worked so they move on.
  if (str(formData, "hp_field")) return { ok: true, message: "Thanks! We'll be in touch soon." };

  if (rateLimited(`quote:${await clientIp()}`, 5, HOUR))
    return { ok: false, message: "Too many requests. Please wait a while or call us directly." };

  const parsed = quoteSchema.safeParse({
    name: str(formData, "name"),
    phone: str(formData, "phone"),
    email: str(formData, "email"),
    service: str(formData, "service"),
    description: str(formData, "description"),
    budget: str(formData, "budget"),
    contactMethod: str(formData, "contactMethod"),
    website: "",
  });
  if (!parsed.success)
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: flattenErrors(parsed.error) };

  const photos = formData.getAll("photos").filter((f): f is File => f instanceof File && f.size > 0);
  const photoError = validatePhotos(photos);
  if (photoError) return { ok: false, message: photoError, fieldErrors: { photos: photoError } };

  const db = getSupabase();
  if (!db) return { ok: false, message: GENERIC_ERROR };

  try {
    const folder = crypto.randomUUID();
    const photoPaths: string[] = [];
    for (const [i, file] of photos.slice(0, MAX_FILES).entries()) {
      const kind = await sniffImage(file);
      if (!kind) {
        const msg = `"${file.name}" isn't a valid JPG, PNG or WebP image.`;
        return { ok: false, message: msg, fieldErrors: { photos: msg } };
      }
      const path = `${folder}/${i + 1}.${kind.ext}`;
      const { error } = await db.storage
        .from("quote-uploads")
        .upload(path, file, { contentType: kind.type, upsert: false });
      if (error) throw error;
      photoPaths.push(`quote-uploads/${path}`);
    }

    const q = parsed.data;
    const { error } = await db.from("quote_requests").insert({
      name: q.name,
      phone: q.phone,
      email: q.email,
      service: q.service,
      description: q.description,
      budget: q.budget ?? null,
      contact_method: q.contactMethod ?? null,
      photo_urls: photoPaths,
    });
    if (error) throw error;

    await notifyOwner(`New quote request from ${q.name}`, {
      Name: q.name,
      Phone: q.phone,
      Email: q.email,
      Service: q.service,
      Budget: q.budget,
      "Preferred contact": q.contactMethod,
      Description: q.description,
      Photos: photoPaths.length ? `${photoPaths.length} uploaded (see Supabase Storage > quote-uploads)` : undefined,
    });

    return { ok: true, message: "Thank you! Your request is in. We'll get back to you shortly." };
  } catch (err) {
    console.error("submitQuote failed:", err instanceof Error ? err.message : err);
    return { ok: false, message: GENERIC_ERROR };
  }
}

export async function submitReview(formData: FormData): Promise<ActionResult> {
  if (str(formData, "hp_field")) return { ok: true, message: "Thanks for your review!" };

  if (rateLimited(`review:${await clientIp()}`, 3, HOUR))
    return { ok: false, message: "Too many submissions. Please try again later." };

  const parsed = reviewSchema.safeParse({
    customerName: str(formData, "customerName"),
    location: str(formData, "location"),
    rating: str(formData, "rating"),
    message: str(formData, "message"),
    website: "",
  });
  if (!parsed.success)
    return { ok: false, message: "Please fix the highlighted fields.", fieldErrors: flattenErrors(parsed.error) };

  const db = getSupabase();
  if (!db) return { ok: false, message: GENERIC_ERROR };

  const r = parsed.data;
  const { error } = await db.from("testimonials").insert({
    customer_name: r.customerName,
    location: r.location || null,
    rating: r.rating,
    message: r.message,
    is_approved: false,
  });
  if (error) {
    console.error("submitReview failed:", error.message);
    return { ok: false, message: GENERIC_ERROR };
  }

  await notifyOwner(`New review from ${r.customerName} (${r.rating}/5)`, {
    Name: r.customerName,
    Location: r.location,
    Rating: `${r.rating} / 5`,
    Review: r.message,
    Next: "Approve it by setting is_approved = true in Supabase (Table Editor > testimonials).",
  });

  return { ok: true, message: "Thank you! Your review will appear once we've approved it." };
}
