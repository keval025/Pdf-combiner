import type { Metadata } from "next";
import ReviewForm from "@/components/ReviewForm";
import Reveal from "@/components/Reveal";
import { PageHero, SectionHeading, TestimonialCard } from "@/components/ui";
import { getTestimonials } from "@/lib/data";
import { IMG } from "@/lib/images";
import { OG_IMAGES, SITE } from "@/lib/site";

export const revalidate = 60;

const title = "Customer Reviews";
const description = `Read what customers say about ${SITE.name}, and share your own experience.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/testimonials" },
  openGraph: { title, description, url: "/testimonials", type: "website", images: OG_IMAGES }, twitter: { card: "summary_large_image", title, description, images: OG_IMAGES },
};

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();
  return (
    <>
      <PageHero title="Customer Reviews" intro="Kind words from the Austin homeowners we've worked with." image={IMG.kitchen2} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {testimonials.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => <TestimonialCard key={t.id} t={t} index={i} />)}
          </div>
        ) : (
          <p className="text-center text-muted">No reviews yet. Be the first to leave one below!</p>
        )}
      </section>
      <section id="leave-a-review" className="bg-sand py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <SectionHeading eyebrow="Worked with us?" title="Leave a review" intro="Your feedback helps neighbors find honest, quality carpentry." />
          <Reveal>
            <ReviewForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
