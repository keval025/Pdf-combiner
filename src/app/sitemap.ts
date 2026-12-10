import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/portfolio", "/about", "/testimonials", "/contact"];
  return routes.map((r) => ({
    url: `${SITE.url}${r}`,
    lastModified: new Date(),
    changeFrequency: r === "" || r === "/portfolio" ? "weekly" : "monthly",
    priority: r === "" ? 1 : r === "/contact" ? 0.9 : 0.7,
  }));
}
