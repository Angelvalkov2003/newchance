import type { MetadataRoute } from "next";
import { SERVICES, SITE_URL } from "./data/site";
import { OG_IMAGE } from "./data/seo";

// Снимките в sitemap-а помагат да се появят в Google Images
const PAGE_IMAGES: Record<string, string[]> = {
  "": [OG_IMAGE.url, "/stadion-vasil-levski.webp", "/stadion-ivaylo-etar.webp"],
  "/projects": ["/stadioni-levski-etar.webp", "/stadion-vasil-levski.webp", "/stadion-ivaylo-etar.webp"],
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/projects", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
    ...(PAGE_IMAGES[path] && { images: PAGE_IMAGES[path].map((src) => `${SITE_URL}${src}`) }),
  }));

  const services = SERVICES.map((s) => ({
    url: `${SITE_URL}/services/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [`${SITE_URL}${s.img.src}`],
  }));

  return [...pages, ...services];
}
