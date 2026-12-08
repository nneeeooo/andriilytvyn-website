import type { Metadata } from "next";
import { routing } from "./routing";

/** Canonical origin (no trailing slash). nneeeooo.pp.ua is for internal projects, not this site. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://andriilytvyn.pp.ua";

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

/** Open Graph / Twitter image: the site cover in Sanity, cropped to 1200x630 by the Sanity CDN. */
const ogImage =
  "https://cdn.sanity.io/images/5zmqw6cj/production/5593dd903db3a09c2be5b3e22637d7331ceef868-1600x1200.png?w=1200&h=630&fit=crop&auto=format";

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
  const image = ogImage;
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
