import type { MetadataRoute } from "next";
import { categories } from "@/components/categories";
import { vimeoSrc } from "@/components/vimeo";
import { localizedUrl } from "@/i18n/seo";
import { routing } from "@/i18n/routing";
import { sanityFetch } from "@/sanity/fetch";
import { creosQuery } from "@/sanity/queries";

// /blog and /resume are noindex for now, so they stay out of the sitemap.
const pages = ["/", "/projects", "/privacy", "/copyright"];

/** Next writes sitemap video fields into the XML unescaped: escape `&` (Vimeo URLs) and `<` ourselves. */
const xml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** A portfolio category's URL: the first category is /portfolio (its canonical). */
const categoryPath = (slug: string) =>
  slug === categories[0].slug ? "/portfolio" : `/portfolio/${slug}`;

/**
 * Every page in both languages, with hreflang alternates. Portfolio pages also list their images and
 * Vimeo videos (image / video sitemap), so the work itself can show up in Google Images and video results.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const portfolio = await Promise.all(
    categories.map(async (c) => {
      const creos = await sanityFetch(creosQuery, { category: c.slug, locale: "en" });
      return {
        path: categoryPath(c.slug),
        images: creos.flatMap((creo) => (creo.image && !creo.vimeo ? [creo.image] : [])),
        videos: creos.flatMap((creo, i) => {
          const player = vimeoSrc(creo.vimeo);
          if (!player || !creo.image) return [];
          const title = creo.title || `AI video ${i + 1}`;
          return [
            {
              title: xml(title),
              description: xml(`${title} — AI video by Andrii Lytvyn`),
              thumbnail_loc: creo.image,
              player_loc: xml(player),
              ...(creo.publishedAt && { publication_date: creo.publishedAt }),
            },
          ];
        }),
      };
    }),
  );

  type Entry = {
    path: string;
    images?: string[];
    videos?: MetadataRoute.Sitemap[number]["videos"];
  };
  const entries: Entry[] = [...pages.map((path) => ({ path })), ...portfolio];
  return entries.flatMap(({ path, images, videos }) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(locale, path),
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(l, path)])),
      },
      ...(images?.length && { images }),
      ...(videos?.length && { videos }),
    })),
  );
}
