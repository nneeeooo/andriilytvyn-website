import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { categories, type CategorySlug } from "./categories";
import { ActiveCategoryNav, CategoryNav } from "./category-nav";
import { CreoGrid } from "./creo-grid";
import { PortfolioSortButton, PortfolioSortProvider } from "./portfolio-sort";
import { sanityFetch } from "@/sanity/fetch";
import { creosQuery } from "@/sanity/queries";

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
  const label = (await getTranslations("categories"))(current.slug);
  const creos = await sanityFetch(creosQuery, { category: current.slug, locale });
  return (
    <CreoGrid
      key={current.slug}
      creos={creos}
      label={label}
      columns={current.columns}
      phoneColumns={"phoneColumns" in current ? current.phoneColumns : undefined}
    />
  );
}
