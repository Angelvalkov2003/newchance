import type { Metadata } from "next";
import { COMPANY } from "./site";

// Снимката при споделяне (Facebook, Viber, WhatsApp, LinkedIn, Google) – НС „Васил Левски“ и стадион „Ивайло“
export const OG_IMAGE = {
  url: "/og-stadioni.jpg",
  width: 1200,
  height: 630,
  alt: "New Chance – Национален стадион „Васил Левски“ и стадион „Ивайло“",
};

/**
 * Пълни metadata за страница. Next слива metadata само на първо ниво, затова
 * openGraph/twitter на страницата иначе изтриват siteName, locale и снимката от layout-а.
 */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const fullTitle = title ? `${title} | ${COMPANY}` : undefined;
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "bg_BG",
      siteName: COMPANY,
      url: path,
      ...(fullTitle && { title: fullTitle }),
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      ...(fullTitle && { title: fullTitle }),
      description,
      images: [OG_IMAGE.url],
    },
  };
}
