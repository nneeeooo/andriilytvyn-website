import type { MetadataRoute } from "next";
import { categories } from "@/components/categories";

const base = "https://nneeeooo.pp.ua";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/blog",
    "/projects",
    "/resume",
    "/privacy",
    "/copyright",
    // /portfolio is the first category, so list the others only
    ...categories.slice(1).map((c) => `/portfolio/${c.slug}`),
    "/portfolio",
  ];
  return paths.map((path) => ({ url: `${base}${path}` }));
}
