import { localizedUrl, siteUrl } from "@/i18n/seo";

/**
 * schema.org structured data (JSON-LD) for Google rich results. Every page links its nodes to the same
 * Person and WebSite by `@id`, so Google merges them into one entity: Andrii Lytvyn, the site's author.
 * Check changes with https://search.google.com/test/rich-results.
 */

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

type Node = Record<string, unknown>;

/** `<script type="application/ld+json">` for a list of nodes (one @graph). */
export function JsonLd({ graph }: { graph: Node[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return (
    <script
      type="application/ld+json"
      // `<` as <, so text from Sanity can never close the script tag.
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}

/** Home > ... trail. `items` are [name, path without locale] pairs, home first. */
export function breadcrumbs(locale: string, items: [name: string, path: string][]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${localizedUrl(locale, items.at(-1)![1])}#breadcrumb`,
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: localizedUrl(locale, path),
    })),
  };
}

/** A listing page (portfolio category, projects) and its items, with its breadcrumb trail. */
export function collectionPage(o: {
  locale: string;
  path: string;
  name: string;
  description: string;
  items: Node[];
}): Node {
  const url = localizedUrl(o.locale, o.path);
  return {
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    url,
    name: o.name,
    description: o.description,
    inLanguage: o.locale,
    isPartOf: { "@id": websiteId },
    author: { "@id": personId },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: o.items.length,
      itemListElement: o.items.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
    },
  };
}
