import type { Metadata } from "next";
import PortfolioGallery from "@/components/PortfolioGallery";
import { PageHero, QuoteBand } from "@/components/ui";
import { getProjects } from "@/lib/data";
import { IMG } from "@/lib/images";
import { OG_IMAGES, SITE } from "@/lib/site";

export const revalidate = 60;

const title = "Portfolio: Custom Carpentry Projects";
const description = `Browse kitchens, furniture, decks, built-ins and finish carpentry by ${SITE.name} in Austin, Texas.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/portfolio" },
  openGraph: { title, description, url: "/portfolio", type: "website", images: OG_IMAGES }, twitter: { card: "summary_large_image", title, description, images: OG_IMAGES },
};

export default async function PortfolioPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHero title="Our Work" intro="A look at recent kitchens, furniture, decks and more. Tap any project to see it larger." image={IMG.cabinets} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <PortfolioGallery projects={projects} />
      </section>
      <QuoteBand title="Like what you see?" text="Let's talk about building something just as good for your home." />
    </>
  );
}
