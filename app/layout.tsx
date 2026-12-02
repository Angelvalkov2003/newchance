import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { COMPANY, EMAIL, PHONES, SERVICES, SITE_URL, TAGLINE } from "./data/site";
import { OG_IMAGE, pageMetadata } from "./data/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

// Oswald няма надежден кириличен набор – само latin (мотото е "New Chance")
const display = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// ~155 знака – толкова показва Google под заглавието
const DESCRIPTION =
  "New Chance (Ню шанс 96) – изграждане, обновяване и поддръжка на стадиони, тенис кортове и лекоатлетически писти. Строителство, ремонти и асфалтиране.";

// Варианти на името, с които хората търсят фирмата – Google ги ползва чрез schema.org alternateName
const ALT_NAMES = ["Ню шанс 96", "New Chance 96", "NewChance", "Ню Чанс"];

const base = pageMetadata({ description: DESCRIPTION, path: "/" });

export const metadata: Metadata = {
  ...base,
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY} | ${TAGLINE}`,
    template: `%s | ${COMPANY}`,
  },
  applicationName: COMPANY,
  keywords: [
    "New Chance",
    "Ню шанс 96",
    "New Chance 96",
    "Ontario Sport",
    "спортни терени",
    "стадиони",
    "изграждане на спортни игрища",
    "изкуствена трева",
    "тенис кортове",
    "лекоатлетически писти",
    "строителство",
    "ремонти",
    "хидроизолации",
    "асфалтиране",
    "недвижими имоти",
  ],
  openGraph: { ...base.openGraph, title: `${COMPANY} | ${TAGLINE}` },
  twitter: { ...base.twitter, title: `${COMPANY} | ${TAGLINE}` },
  // Позволява голяма снимка и пълен откъс в резултатите на Google
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
};

// Цвят на лентата на браузъра на телефон – лилавото от логото
export const viewport: Viewport = { themeColor: "#521a5c" };

// Структурирани данни: WebSite (името на сайта в резултатите) + фирмата (Knowledge Panel/бранд търсене)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: COMPANY,
      alternateName: ALT_NAMES,
      inLanguage: "bg",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "GeneralContractor",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY,
      alternateName: ALT_NAMES,
      url: SITE_URL,
      description: DESCRIPTION,
      image: `${SITE_URL}${OG_IMAGE.url}`,
      logo: `${SITE_URL}/icon.png`,
      slogan: TAGLINE,
      email: EMAIL,
      telephone: PHONES.map((p) => p.href.replace("tel:", "")),
      areaServed: { "@type": "Country", name: "България" },
      knowsAbout: SERVICES.map((s) => s.title),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bg" className={`${inter.variable} ${display.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
