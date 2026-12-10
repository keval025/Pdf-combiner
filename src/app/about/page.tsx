import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import SafeImage from "@/components/SafeImage";
import { PageHero, QuoteBand, SectionHeading } from "@/components/ui";
import { IMG } from "@/lib/images";
import { OG_IMAGES, SITE } from "@/lib/site";

const title = "About Bass Carpentry";
const description = `Meet the team behind ${SITE.name}: friendly, registered & insured carpenters building custom work across ${SITE.serviceArea}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", type: "website", images: OG_IMAGES }, twitter: { card: "summary_large_image", title, description, images: OG_IMAGES },
};

const VALUES = [
  { title: "Honest craft", text: "We use real materials, proper joinery and finishes meant to last, with no shortcuts hidden behind trim." },
  { title: "Clear communication", text: "Straightforward quotes, regular updates and a team that picks up the phone." },
  { title: "Respect for your home", text: "We protect your space, keep the site tidy and treat every home as if it were our own." },
  { title: "Built to last", text: "We stand behind our work. Great carpentry should still look good a generation from now." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" intro="Friendly faces, good service and quality work: that's how we do carpentry." image={IMG.workshop} />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-dark">Our story</p>
          <h2 className="mt-2 text-3xl font-bold text-walnut-deep sm:text-4xl">Artisan carpentry, made in Austin</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              {SITE.name} is a locally run carpentry business creating custom work for homes across Austin and the surrounding area. We&apos;re a {SITE.credential.toLowerCase()}, so you can hire us with confidence.
            </p>
            <p>
              Whether it&apos;s a statement kitchen, a one-of-a-kind table or a deck made for Texas evenings, we bring the same care to every project: listen first, plan carefully, then build it properly.
            </p>
            <p>
              <strong className="text-walnut-deep">Experience:</strong> {SITE.yearsExperience} years in the trade.
            </p>
          </div>
        </Reveal>
        <Reveal delay={150} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-wood shadow-xl">
          <SafeImage src={IMG.workshopDetail} alt="Hand tools and timber in the Bass Carpentry workshop" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </Reveal>
      </section>

      <section className="bg-sand py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What we stand for" title="Our values" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 100} className="rounded-lg border border-oak/30 bg-white p-6">
                <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded bg-accent" />
                <h3 className="text-xl font-bold text-walnut-deep">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Inside the shop" title="Where the work happens" />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            [IMG.workshop, "Timber and tools laid out on the workshop bench"],
            [IMG.workshopDetail, "Close-up of hand tools used for joinery"],
            [IMG.cabinets, "A finished custom cabinet built in the workshop"],
          ].map(([src, alt], i) => (
            <Reveal key={src} delay={i * 100} className="relative aspect-[4/5] overflow-hidden rounded-lg bg-wood">
              <SafeImage src={src} alt={alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
            </Reveal>
          ))}
        </div>
      </section>

      <QuoteBand />
    </>
  );
}
