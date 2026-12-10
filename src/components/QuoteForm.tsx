"use client";

import { useRef, useState, useTransition } from "react";
import { submitQuote } from "@/app/actions";
import { ACCEPTED_IMAGE_TYPES, BUDGET_OPTIONS, CONTACT_METHODS, MAX_FILES, SERVICE_OPTIONS } from "@/lib/site";
import { flattenErrors, quoteSchema, validatePhotos, type FieldErrors } from "@/lib/validation";
import { FieldError, FormBanner } from "./StatusMessage";

const label = "mb-1.5 block text-sm font-semibold text-walnut-deep";

export default function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [banner, setBanner] = useState<{ kind: "success" | "error"; message: string } | null>(null);
  const [pending, startTransition] = useTransition();

  function addFiles(list: FileList | null) {
    if (!list) return;
    const merged = [...files, ...Array.from(list)];
    const problem = validatePhotos(merged);
    if (problem) {
      setErrors((e) => ({ ...e, photos: problem }));
    } else {
      setErrors((e) => {
        const { photos, ...rest } = e;
        void photos;
        return rest;
      });
      setFiles(merged);
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBanner(null);
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Same Zod schema as the server, run here for instant feedback
    const parsed = quoteSchema.safeParse({
      name: fd.get("name"),
      phone: fd.get("phone"),
      email: fd.get("email"),
      service: fd.get("service"),
      description: fd.get("description"),
      budget: fd.get("budget") ?? "",
      contactMethod: fd.get("contactMethod") ?? "",
      website: "",
    });
    const found: FieldErrors = parsed.success ? {} : flattenErrors(parsed.error);
    const photoProblem = validatePhotos(files);
    if (photoProblem) found.photos = photoProblem;
    setErrors(found);
    if (Object.keys(found).length) {
      setBanner({ kind: "error", message: "Please fix the highlighted fields and try again." });
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    fd.delete("photos");
    files.forEach((f) => fd.append("photos", f));

    startTransition(async () => {
      try {
        const res = await submitQuote(fd);
        if (res.ok) {
          setBanner({ kind: "success", message: res.message });
          setFiles([]);
          form.reset();
        } else {
          setErrors(res.fieldErrors ?? {});
          setBanner({ kind: "error", message: res.message });
        }
      } catch {
        setBanner({ kind: "error", message: "We couldn't send your request. Please check your connection or call us instead." });
      }
    });
  }

  const inv = (k: string) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5 rounded-lg border border-oak/30 bg-white p-5 shadow-sm sm:p-8">
      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Full name *</label>
          <input id="name" name="name" autoComplete="name" required className="field" {...inv("name")} />
          <FieldError id="name-err" message={errors.name} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone *</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required className="field" {...inv("phone")} />
          <FieldError id="phone-err" message={errors.phone} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={label}>Email *</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="field" {...inv("email")} />
        <FieldError id="email-err" message={errors.email} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className={label}>Service type *</label>
          <select id="service" name="service" defaultValue="" required className="field" {...inv("service")}>
            <option value="" disabled>Select a service…</option>
            {SERVICE_OPTIONS.map((s) => <option key={s}>{s}</option>)}
          </select>
          <FieldError id="service-err" message={errors.service} />
        </div>
        <div>
          <label htmlFor="budget" className={label}>Budget range</label>
          <select id="budget" name="budget" defaultValue="" className="field" {...inv("budget")}>
            <option value="">Prefer not to say</option>
            {BUDGET_OPTIONS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className={label}>Tell us about your project *</label>
        <textarea id="description" name="description" rows={5} required placeholder="What would you like built? Sizes, materials, timing…" className="field" {...inv("description")} />
        <FieldError id="description-err" message={errors.description} />
      </div>

      <fieldset>
        <legend className={label}>Preferred contact method</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {CONTACT_METHODS.map((m) => (
            <label key={m} className="inline-flex min-h-11 items-center gap-2 text-charcoal">
              <input type="radio" name="contactMethod" value={m} className="h-4 w-4 accent-[#b4562b]" /> {m}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="photos" className={label}>Photos (optional)</label>
        <input
          ref={fileRef}
          id="photos"
          type="file"
          multiple
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          onChange={(e) => addFiles(e.target.files)}
          className="block w-full text-sm file:mr-4 file:min-h-11 file:cursor-pointer file:rounded file:border-0 file:bg-sand file:px-4 file:font-semibold file:text-walnut-deep hover:file:bg-oak/30"
          {...inv("photos")}
        />
        <p className="mt-1.5 text-xs text-muted">Up to {MAX_FILES} images (JPG, PNG or WebP), 5MB each.</p>
        <FieldError id="photos-err" message={errors.photos} />
        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((f, i) => (
              <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 rounded bg-sand px-3 py-2 text-sm">
                <span className="truncate">{f.name} <span className="text-muted">({(f.size / 1024 / 1024).toFixed(1)}MB)</span></span>
                <button type="button" onClick={() => setFiles(files.filter((_, n) => n !== i))} className="min-h-9 shrink-0 px-2 font-semibold text-accent-dark hover:underline" aria-label={`Remove ${f.name}`}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {banner && <FormBanner kind={banner.kind} message={banner.message} />}

      <button type="submit" disabled={pending} className="btn btn-primary w-full !text-lg disabled:cursor-wait disabled:opacity-70">
        {pending ? "Sending…" : "Send my request"}
      </button>
      <p className="text-center text-xs text-muted">Free quote. No obligation. We&apos;ll never share your details.</p>
    </form>
  );
}
