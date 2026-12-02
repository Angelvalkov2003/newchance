import type { MetadataRoute } from "next";
import { COMPANY, TAGLINE } from "./data/site";

// Иконата и цветът при „Добави към началния екран“ на телефон
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY,
    short_name: COMPANY,
    description: TAGLINE,
    start_url: "/",
    display: "standalone",
    background_color: "#521a5c",
    theme_color: "#521a5c",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" }],
  };
}
