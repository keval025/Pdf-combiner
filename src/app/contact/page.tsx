import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import Reveal from "@/components/Reveal";
import { PageHero } from "@/components/ui";
import { IMG } from "@/lib/images";
import { OG_IMAGES, SITE } from "@/lib/site";

const title = "Get a Free Quote";
const description = `Request a free carpentry quote from ${SITE.name} in Austin, TX. Call, message or send your project details and photos.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact", type: "website", images: OG_IMAGES }, twitter: { card: "summary_large_image", title, description, images: OG_IMAGES },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Get a Free Quote" intro="Tell us about your project and we'll get back to you quickly. Photos help!" image={IMG.workshop} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-5 lg:px-8">
        <Reveal className="lg:col-span-3">
          <QuoteForm />
        </Reveal>

        <aside className="space-y-6 lg:col-span-2" aria-label="Contact details">
          <Reveal delay={100} className="rounded-lg border border-oak/30 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-walnut-deep">Contact details</h2>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">Phone</dt>
                <dd><a href={`tel:${SITE.phoneTel}`} className="text-lg font-semibold hover:text-accent-dark">{SITE.phoneDisplay}</a></dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">Email</dt>
                <dd><a href={`mailto:${SITE.email}`} className="break-all text-lg font-semibold hover:text-accent-dark">{SITE.email}</a></dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">Service area</dt>
                <dd className="text-lg">{SITE.serviceArea}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">Hours</dt>
                <dd className="text-lg">{SITE.hours}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">Instagram</dt>
                <dd><a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold hover:text-accent-dark">{SITE.instagramHandle}</a></dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={200} className="overflow-hidden rounded-lg border border-oak/30 bg-sand shadow-sm">
            <iframe
              title="Map of our Austin, Texas service area"
              src="https://www.google.com/maps?q=Austin,+TX&z=10&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0"
              allowFullScreen
            />
          </Reveal>
        </aside>
      </section>
    </>
  );
}
