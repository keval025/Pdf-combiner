import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SafeImage from "@/components/SafeImage";
import { ProjectCard, QuoteBand, SectionHeading, ServiceCard, TestimonialCard } from "@/components/ui";
import { getProjects, getServices, getTestimonials } from "@/lib/data";
import { IMG } from "@/lib/images";
import { OG_IMAGES, SITE } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | Custom Carpentry in Austin, TX` },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { title: `${SITE.name} | Custom Carpentry in Austin, TX`, description: SITE.description, url: "/", type: "website", images: OG_IMAGES },
};

const WHY = [
  { title: "Registered & Insured", text: "A properly registered and insured general contractor, so your home and your investment are protected." },
  { title: "Friendly Faces", text: "You'll deal with the people doing the work. Clear communication and no surprises from first call to final walkthrough." },
  { title: "Quality Craftsmanship", text: "Solid joinery, honest materials and careful finishing. Built to be used and loved for decades." },
  { title: "Made for Austin", text: "Local carpenters who understand Texas homes, Texas heat and the way Austin families live." },
];

export default async function HomePage() {
  const [services, projects, testimonials] = await Promise.all([getServices(), getProjects(), getTestimonials()]);
  const featured = (projects.filter((p) => p.is_featured).length ? projects.filter((p) => p.is_featured) : projects).slice(0, 3);
  const instaImages = projects.map((p) => p.cover_image_url).filter((u): u is string => !!u).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-wood text-cream">
        <SafeImage src={IMG.hero} alt="A carpenter's workbench with hand tools and fresh timber" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-walnut-deep/90 via-walnut-deep/65 to-walnut-deep/20" />
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="mb-5 inline-block rounded-full border border-oak/60 bg-walnut-deep/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-oak backdrop-blur">
            {SITE.credential}
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Handcrafted carpentry for Austin homes.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/90 sm:text-xl">
            {SITE.tagline}. Friendly faces, good service and quality work you can see and feel.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary !px-8 text-lg">Get a Free Quote</Link>
            <Link href="/portfolio" className="btn btn-outline !px-8 text-lg">View Our Work</Link>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="At a glance" className="border-b border-oak/30 bg-sand">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 text-center sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            ["Licensed", "Registered & Insured"],
            ["Local", "Austin, Texas"],
            ["Experience", `${SITE.yearsExperience} years`],
            ["Quotes", "Always free"],
          ].map(([k, v]) => (
            <li key={k}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dark">{k}</p>
              <p className="mt-1 font-serif text-lg font-bold text-walnut-deep">{v}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeading eyebrow="What we do" title="Custom carpentry, built around you" intro="From a single piece of furniture to a full kitchen, every job is measured, cut and finished by hand." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
        <div className="mt-10 text-center">
          <Link href="/services" className="btn btn-dark">All services</Link>
        </div>
      </section>

      {/* Featured projects */}
      <section className="bg-sand py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Recent work" title="Featured projects" intro="A few of our favorite builds around Austin." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
          </div>
          <div className="mt-10 text-center">
            <Link href="/portfolio" className="btn btn-dark">See the full portfolio</Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeading eyebrow="Why Bass Carpentry" title="Quality work, friendly service" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 100} className="rounded-lg border border-oak/30 bg-white p-6">
              <span aria-hidden="true" className="mb-4 block h-1 w-10 rounded bg-accent" />
              <h3 className="text-xl font-bold text-walnut-deep">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{w.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-sand py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Kind words" title="What our customers say" />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => <TestimonialCard key={t.id} t={t} index={i} />)}
          </div>
          <div className="mt-10 text-center">
            <Link href="/testimonials" className="btn btn-dark">Read more reviews</Link>
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeading eyebrow="Follow along" title={`See more on Instagram ${SITE.instagramHandle}`} intro="Fresh builds, behind-the-scenes shop moments and finished projects, posted regularly." />
        <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
          {instaImages.map((src, i) => (
            <Reveal key={`${src}-${i}`} delay={i * 60}>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Open Bass Carpentry on Instagram" className="group relative block aspect-square overflow-hidden rounded bg-wood">
                <SafeImage src={src} alt="" fill sizes="(min-width:1024px) 16vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </a>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Follow {SITE.instagramHandle}</a>
        </div>
      </section>

      <QuoteBand />
    </>
  );
}
