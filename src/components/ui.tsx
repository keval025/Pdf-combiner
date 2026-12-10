import Link from "next/link";
import Reveal from "./Reveal";
import SafeImage from "./SafeImage";
import type { Project, Service, Testimonial } from "@/lib/types";

export function Stars({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="inline-flex gap-0.5 text-accent">
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={n <= rating ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.400 6.100 20.500l1.200-6.500L2.500 9.400l6.600-.9z" />
        </svg>
      ))}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = true,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={`mb-10 max-w-2xl sm:mb-14 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-oak" : "text-accent-dark"}`}>{eyebrow}</p>
      )}
      <h2 className={`text-3xl font-bold leading-tight sm:text-4xl ${light ? "text-cream" : "text-walnut-deep"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-cream/80" : "text-muted"}`}>{intro}</p>}
    </Reveal>
  );
}

export function PageHero({ title, intro, image }: { title: string; intro: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-wood py-20 text-cream sm:py-28">
      <SafeImage src={image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-walnut-deep/80 to-walnut-deep/30" />
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-cream/85">{intro}</p>
      </div>
    </section>
  );
}

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <Reveal as="article" delay={(index % 3) * 100} className="group overflow-hidden rounded-lg border border-oak/30 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-wood">
        {service.image_url && (
          <SafeImage src={service.image_url} alt={`${service.title}`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-walnut-deep">{service.title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{service.description}</p>
      </div>
    </Reveal>
  );
}

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <Reveal as="article" delay={(index % 3) * 100} className="group relative overflow-hidden rounded-lg bg-wood shadow-sm transition-shadow duration-300 hover:shadow-xl">
      <div className="relative aspect-[4/5]">
        {project.cover_image_url && (
          <SafeImage src={project.cover_image_url} alt={project.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/90 via-walnut-deep/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-oak">{project.category}</p>
          <h3 className="mt-1 text-xl font-bold">{project.title}</h3>
        </div>
      </div>
    </Reveal>
  );
}

export function TestimonialCard({ t, index = 0 }: { t: Testimonial; index?: number }) {
  return (
    <Reveal as="article" delay={(index % 3) * 100} className="flex h-full flex-col rounded-lg border border-oak/30 bg-white p-6 shadow-sm">
      <Stars rating={t.rating} />
      <blockquote className="mt-4 flex-1 leading-relaxed text-charcoal">&ldquo;{t.message}&rdquo;</blockquote>
      <footer className="mt-5 border-t border-sand pt-4">
        <p className="font-semibold text-walnut-deep">{t.customer_name}</p>
        {t.location && <p className="text-sm text-muted">{t.location}</p>}
      </footer>
    </Reveal>
  );
}

export function QuoteBand({ title = "Ready to start your project?", text = "Tell us what you have in mind. Quotes are free, and we'll get back to you quickly." }: { title?: string; text?: string }) {
  return (
    <section className="bg-walnut-deep py-16 text-center text-cream sm:py-20">
      <Reveal className="mx-auto max-w-3xl px-4">
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-cream/80">{text}</p>
        <Link href="/contact" className="btn btn-primary mt-8 !px-8 text-lg">
          Get a Free Quote
        </Link>
      </Reveal>
    </section>
  );
}


