import type { MetadataRoute } from "next";
import { hospitals } from "@/lib/hospitals";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/how-it-works", "/plan", "/specialities", "/services", "/hospitals", "/travel", "/about", "/faq", "/enquire", "/legal/privacy", "/legal/terms", "/legal/disclaimer"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : p === "/enquire" ? 0.9 : 0.7 })),
    ...hospitals.map((h) => ({ url: `${SITE_URL}/hospitals/${h.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
