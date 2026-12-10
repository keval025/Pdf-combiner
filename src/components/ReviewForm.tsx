"use client";

import { useState, useTransition } from "react";
import { submitReview } from "@/app/actions";
import { flattenErrors, reviewSchema, type FieldErrors } from "@/lib/validation";
import { FieldError, FormBanner } from "./StatusMessage";

const label = "mb-1.5 block text-sm font-semibold text-walnut-deep";

export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [banner, setBanner] = useState<{ kind: "success" | "error"; message: string } | null>(null);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBanner(null);
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("rating", rating ? String(rating) : "");

    const parsed = reviewSchema.safeParse({
      customerName: fd.get("customerName"),
      location: fd.get("location") ?? "",
      rating: fd.get("rating"),
      message: fd.get("message"),
      website: "",
    });
    if (!parsed.success) {
      const found = flattenErrors(parsed.error);
      if (!rating) found.rating = "Choose a star rating";
      setErrors(found);
      setBanner({ kind: "error", message: "Please fix the highlighted fields and try again." });
      return;
    }
    setErrors({});

    startTransition(async () => {
      try {
        const res = await submitReview(fd);
        if (res.ok) {
          setBanner({ kind: "success", message: res.message });
          setRating(0);
          form.reset();
        } else {
          setErrors(res.fieldErrors ?? {});
          setBanner({ kind: "error", message: res.message });
        }
      } catch {
        setBanner({ kind: "error", message: "We couldn't send your review. Please try again in a moment." });
      }
    });
  }

  const inv = (k: string) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-lg border border-oak/30 bg-white p-5 shadow-sm sm:p-8">
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="r-name" className={label}>Your name *</label>
          <input id="r-name" name="customerName" autoComplete="name" required className="field" {...inv("customerName")} />
          <FieldError id="customerName-err" message={errors.customerName} />
        </div>
        <div>
          <label htmlFor="r-loc" className={label}>Location (optional)</label>
          <input id="r-loc" name="location" placeholder="e.g. Round Rock, TX" className="field" />
        </div>
      </div>

      <fieldset>
        <legend className={label}>Your rating *</legend>
        <div className="flex gap-1" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer p-1">
              <input type="radio" name="stars" value={n} checked={rating === n} onChange={() => setRating(n)} className="peer sr-only" aria-label={`${n} star${n > 1 ? "s" : ""}`} />
              <svg width="34" height="34" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill={n <= rating ? "currentColor" : "none"} className="text-accent transition-transform peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-accent hover:scale-110" aria-hidden="true">
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" />
              </svg>
            </label>
          ))}
        </div>
        <FieldError id="rating-err" message={errors.rating} />
      </fieldset>

      <div>
        <label htmlFor="r-msg" className={label}>Your review *</label>
        <textarea id="r-msg" name="message" rows={5} required className="field" placeholder="Tell us about your experience…" {...inv("message")} />
        <FieldError id="message-err" message={errors.message} />
      </div>

      {banner && <FormBanner kind={banner.kind} message={banner.message} />}

      <button type="submit" disabled={pending} className="btn btn-dark w-full disabled:cursor-wait disabled:opacity-70">
        {pending ? "Sending…" : "Submit review"}
      </button>
      <p className="text-center text-xs text-muted">Reviews appear on the site after we approve them.</p>
    </form>
  );
}
