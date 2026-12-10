import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-walnut-deep pb-24 text-cream/90 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-serif text-2xl font-bold text-cream">{SITE.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/75">
            {SITE.tagline}. Friendly faces, good service and quality work.
          </p>
          <p className="mt-3 inline-block rounded border border-oak/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-oak">
            {SITE.credential}
          </p>
        </div>

        <div>
          <h2 className="font-serif text-lg text-cream">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-cream/80 transition-colors hover:text-oak">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-lg text-cream">Get in touch</h2>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-oak">{SITE.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-oak">{SITE.email}</a>
            </li>
            <li>Serving {SITE.serviceArea}</li>
            <li>{SITE.hours}</li>
            <li>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-oak">
                Instagram {SITE.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/60">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
