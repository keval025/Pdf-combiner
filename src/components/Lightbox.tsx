"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SafeImage from "./SafeImage";

export type LightboxItem = { src: string; alt: string; title: string; description: string; category: string };

export default function Lightbox({
  items,
  startIndex,
  onClose,
}: {
  items: LightboxItem[];
  startIndex: number;
  onClose: () => void;
}) {
  const [i, setI] = useState(startIndex);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const count = items.length;

  const prev = useCallback(() => setI((n) => (n - 1 + count) % count), [count]);
  const next = useCallback(() => setI((n) => (n + 1) % count), [count]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, [onClose, prev, next]);

  const item = items[i];
  if (!item) return null;

  const navBtn = "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur transition hover:bg-cream/30";

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, image ${i + 1} of ${count}`}
      className="fixed inset-0 z-[90] flex flex-col bg-black/90 p-3 sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image viewer" className="absolute right-3 top-3 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur transition hover:bg-cream/30 sm:right-6 sm:top-6">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>

      <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <SafeImage key={item.src} src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" priority />
      </div>

      {count > 1 && (
        <>
          <button type="button" onClick={prev} aria-label="Previous image" className={`${navBtn} left-2 sm:left-6`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" onClick={next} aria-label="Next image" className={`${navBtn} right-2 sm:right-6`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      )}

      <div className="mx-auto w-full max-w-2xl pt-4 text-center text-cream" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-oak">{item.category}</p>
        <p className="mt-1 font-serif text-xl font-bold">{item.title}</p>
        {item.description && <p className="mt-1 line-clamp-2 text-sm text-cream/75">{item.description}</p>}
        <p className="mt-1 text-xs text-cream/50">{i + 1} / {count}</p>
      </div>
    </div>
  );
}
