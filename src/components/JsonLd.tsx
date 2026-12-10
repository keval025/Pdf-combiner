import { IMG } from "@/lib/images";
import { SITE } from "@/lib/site";

export default function JsonLd() {
  const hasRealPhone = !SITE.phoneTel.includes("0000000");
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    image: IMG.hero,
    ...(hasRealPhone ? { telephone: SITE.phoneTel } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: { "@type": "City", name: "Austin, Texas" },
    knowsAbout: ["Custom carpentry", "Cabinetry", "Custom furniture", "Decks", "Finish carpentry"],
    sameAs: [SITE.instagramUrl],
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; "<" is escaped so it can't close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
