import type { MetadataRoute } from "next";
import { categories } from "@/components/categories";
import { localizedUrl } from "@/i18n/seo";
import { routing } from "@/i18n/routing";

// /blog and /resume are noindex for now, so they stay out of the sitemap.
const paths = [
  "/",
  "/projects",
  "/privacy",
  "/copyright",
  // /portfolio is the first category (its canonical), so list the others only
  ...categories.slice(1).map((c) => `/portfolio/${c.slug}`),
  "/portfolio",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(l, path)])),
      },
    })),
  );
}
