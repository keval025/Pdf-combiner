"use client";

import { useMemo, useState } from "react";
import Lightbox, { type LightboxItem } from "./Lightbox";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import type { Project } from "@/lib/types";

export default function PortfolioGallery({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState<{ items: LightboxItem[]; index: number } | null>(null);

  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  function openProject(p: Project) {
    const srcs = Array.from(new Set([p.cover_image_url, ...p.images].filter((s): s is string => !!s)));
    if (!srcs.length) return;
    setOpen({
      index: 0,
      items: srcs.map((src, n) => ({
        src,
        alt: `${p.title}${srcs.length > 1 ? `, photo ${n + 1}` : ""}`,
        title: p.title,
        description: p.description,
        category: p.category,
      })),
    });
  }

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${
              active === c ? "border-walnut-deep bg-walnut-deep text-cream" : "border-oak/50 bg-white text-walnut-deep hover:border-accent hover:text-accent-dark"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {visible.map((p, i) => (
          <Reveal as="li" key={p.id} delay={(i % 3) * 80}>
            <button
              type="button"
              onClick={() => openProject(p)}
              aria-label={`View ${p.title} (${p.category}) in larger size`}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-lg bg-wood text-left shadow-sm transition-shadow hover:shadow-xl"
            >
              {p.cover_image_url && (
                <SafeImage src={p.cover_image_url} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-walnut-deep/90 via-transparent to-transparent" />
              <span className="absolute inset-x-0 bottom-0 block p-5 text-cream">
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-oak">{p.category}</span>
                <span className="mt-1 block font-serif text-xl font-bold">{p.title}</span>
                {p.images.length > 1 && <span className="mt-1 block text-xs text-cream/70">{p.images.length} photos</span>}
              </span>
            </button>
          </Reveal>
        ))}
      </ul>
      {visible.length === 0 && <p className="text-center text-muted">No projects in this category yet.</p>}

      {open && <Lightbox items={open.items} startIndex={open.index} onClose={() => setOpen(null)} />}
    </>
  );
}
