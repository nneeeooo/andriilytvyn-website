import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/fetch";
import { ogImageQuery } from "@/sanity/queries";
import { routing } from "./routing";

export const siteUrl = "https://nneeeooo.pp.ua";

const ogLocale = { en: "en_US", uk: "uk_UA" } as const;

/** Locale-prefixed path: English has no prefix, Ukrainian starts with /uk. */
export function localizedPath(locale: string, path: string) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  // "/uk", not "/uk/": the home page has no trailing slash.
  return `${prefix}${path === "/" ? "" : path}` || "/";
}

/** Absolute URL of a page in a locale. */
export function localizedUrl(locale: string, path: string) {
  const p = localizedPath(locale, path);
  return p === "/" ? siteUrl : `${siteUrl}${p}`;
}

/** Open Graph / Twitter image: newest project cover from Sanity, cropped to 1200x630 by its CDN. */
export async function getOgImage() {
  const cover = await sanityFetch(ogImageQuery);
  return cover ? `${cover}?w=1200&h=630&fit=crop&auto=format` : undefined;
}

type Options = {
  locale: string;
  /** Path without the locale prefix: "/", "/projects", "/portfolio/stickers". */
  path: string;
  /** Page title; the layout template adds the site name. */
  title?: string;
  /** Full title with no template (home page). */
  absoluteTitle?: string;
  description: string;
  siteName: string;
  /** Path the search engines should index when it differs from `path` (duplicate pages). */
  canonicalPath?: string;
  noindex?: boolean;
};

/**
 * Everything SEO for one page: title, description, canonical, hreflang alternates, Open Graph, Twitter.
 * A page's `openGraph` replaces the layout's whole object (no deep merge), so each page sets all of it.
 */
export async function pageMetadata(o: Options): Promise<Metadata> {
  const canonical = o.canonicalPath ?? o.path;
  const fullTitle = o.absoluteTitle ?? `${o.title} | ${o.siteName}`;
  const image = await getOgImage();
  const alternateLocales = routing.locales.filter((l) => l !== o.locale);

  return {
    title: o.absoluteTitle ? { absolute: o.absoluteTitle } : o.title,
    description: o.description,
    robots: o.noindex ? { index: false, follow: true } : undefined,
    alternates: {
      canonical: localizedPath(o.locale, canonical),
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, localizedPath(l, canonical)])),
        "x-default": localizedPath(routing.defaultLocale, canonical),
      },
    },
    openGraph: {
      type: "website",
      url: localizedPath(o.locale, canonical),
      siteName: o.siteName,
      title: fullTitle,
      description: o.description,
      locale: ogLocale[o.locale as keyof typeof ogLocale],
      alternateLocale: alternateLocales.map((l) => ogLocale[l]),
      images: image ? [{ url: image, width: 1200, height: 630, alt: fullTitle }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: o.description,
      images: image ? [image] : undefined,
    },
  };
}
