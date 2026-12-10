import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SafeImage from "@/components/SafeImage";
import { PageHero, QuoteBand } from "@/components/ui";
import { getServices } from "@/lib/data";
import { IMG } from "@/lib/images";
import { OG_IMAGES, SITE } from "@/lib/site";

export const revalidate = 60;

const title = "Carpentry Services in Austin, TX";
const description = `Custom cabinetry, furniture, decks, built-ins, finish carpentry and remodeling across ${SITE.serviceArea}. ${SITE.credential}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", type: "website", images: OG_IMAGES }, twitter: { card: "summary_large_image", title, description, images: OG_IMAGES },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero title="Our Services" intro={`${SITE.tagline}. Every project is designed, built and finished with care.`} image={IMG.workshopDetail} />
      <section className="mx-auto max-w-7xl space-y-16 px-4 py-20 sm:px-6 sm:space-y-24 lg:px-8">
        {services.map((s, i) => (
          <Reveal key={s.id} as="article" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-wood shadow-lg ${i % 2 ? "lg:order-2" : ""}`}>
              {s.image_url && <SafeImage src={s.image_url} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-dark">0{i + 1}</p>
              <h2 id={s.slug} className="mt-2 text-3xl font-bold text-walnut-deep sm:text-4xl">{s.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{s.description}</p>
              <Link href="/contact" className="btn btn-dark mt-6">Request a quote</Link>
            </div>
          </Reveal>
        ))}
        {services.length === 0 && <p className="text-center text-muted">Services are being updated. Please check back soon, or contact us for a quote.</p>}
      </section>
      <QuoteBand />
    </>
  );
}
