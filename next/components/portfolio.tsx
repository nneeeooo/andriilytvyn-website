import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { categories, type CategorySlug } from "./categories";
import { ActiveCategoryNav, CategoryNav } from "./category-nav";
import { CreoGrid } from "./creo-grid";
import { breadcrumbs, collectionPage, JsonLd, personId } from "./json-ld";
import { PortfolioSortButton, PortfolioSortProvider } from "./portfolio-sort";
import { vimeoSrc } from "./vimeo";
import { sanityFetch } from "@/sanity/fetch";
import { creosQuery } from "@/sanity/queries";
import type { CreosQueryResult } from "@/sanity/types";

export { categories, type CategorySlug } from "./categories";

/**
 * Portfolio layout (app/portfolio/layout.tsx): stays mounted while switching categories, so the
 * filters don't flicker; only the grid (the page) changes.
 * Desktop: vertical category tabs left of the grid; on wide screens they hang in the left margin,
 * mirroring the round SideActions on the right. Phone: the sort button, then pills in a wrapping row.
 * The sort button and its state live here too (PortfolioSortProvider), so they survive grid reloads.
 */
export function PortfolioFrame({ children }: { children: React.ReactNode }) {
  return (
    <PortfolioSortProvider>
      <div className="relative min-[900px]:flex min-[900px]:gap-4 wide:block">
        <div className="hidden w-[15.4rem] shrink-0 min-[900px]:block wide:absolute wide:inset-y-0 wide:right-full wide:mr-4">
          <nav className="sticky top-1 flex flex-col gap-4">
            <Suspense fallback={<CategoryNav variant="tabs" />}>
              <ActiveCategoryNav variant="tabs" />
            </Suspense>
          </nav>
        </div>

        <div className="relative min-w-0 min-[900px]:flex-1">
          <nav className="flex flex-wrap items-start gap-x-2.25 gap-y-3 pb-6 min-[900px]:hidden">
            <PortfolioSortButton />
            <Suspense fallback={<CategoryNav variant="pills" />}>
              <ActiveCategoryNav variant="pills" />
            </Suspense>
          </nav>
          {/* From 900px: sort button right of the grid, pinned while scrolling. */}
          <div className="sticky top-1 z-20 hidden min-[900px]:block">
            <PortfolioSortButton />
          </div>
          {children}
        </div>
      </div>
    </PortfolioSortProvider>
  );
}

/** The page part: one category's creos. */
export async function PortfolioGrid({ category }: { category: CategorySlug }) {
  const current = categories.find((c) => c.slug === category) ?? categories[0];
  const locale = await getLocale();
  const t = await getTranslations();
  const label = t(`categories.${current.slug}`);
  const creos = await sanityFetch(creosQuery, { category: current.slug, locale });
  // The first category lives at /portfolio (its canonical URL).
  const path = current === categories[0] ? "/portfolio" : `/portfolio/${current.slug}`;
  const portfolio = t("nav.portfolio");
  const trail: [string, string][] = [
    [t("nav.home"), "/"],
    [portfolio, "/portfolio"],
  ];
  if (path !== "/portfolio") trail.push([label, path]);
  return (
    <>
      <JsonLd
        graph={[
          collectionPage({
            locale,
            path,
            name: t(`meta.categoryTitles.${current.slug}`),
            description: t("meta.pages.portfolio", { category: label }),
            items: creos.map((creo, i) => creoNode(creo, creo.title || `${label} ${i + 1}`)),
          }),
          breadcrumbs(locale, trail),
        ]}
      />
      <CreoGrid
        key={current.slug}
        creos={creos}
        label={label}
        columns={current.columns}
        phoneColumns={"phoneColumns" in current ? current.phoneColumns : undefined}
      />
    </>
  );
}

/** A creo as schema.org: VideoObject (Vimeo) or ImageObject, both eligible for Google video / image results. */
function creoNode(creo: CreosQueryResult[number], name: string) {
  const common = {
    name,
    creator: { "@id": personId },
    creditText: "Andrii Lytvyn",
    ...(creo.publishedAt && { datePublished: creo.publishedAt }),
  };
  const player = vimeoSrc(creo.vimeo);
  if (player) {
    return {
      "@type": "VideoObject",
      ...common,
      description: name,
      thumbnailUrl: creo.image,
      uploadDate: creo.publishedAt,
      embedUrl: player,
    };
  }
  return {
    "@type": "ImageObject",
    ...common,
    contentUrl: creo.image,
    width: creo.width,
    height: creo.height,
  };
}
