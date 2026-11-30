import { hoverLift } from "./hover";
import Link from "next/link";
import { Fragment } from "react";
import { CreoGrid } from "./creo-grid";
import { MaskIcon } from "./mask-icon";
import { sanityFetch } from "@/sanity/fetch";
import { creosQuery } from "@/sanity/queries";

export const categories = [
  { slug: "ai-video", label: "AI video", icon: "/icons/ai-video.svg", columns: 4 },
  { slug: "static-creo", label: "Static creo", icon: "/icons/static-creo.svg", columns: 4 },
  { slug: "ai-images", label: "AI images", icon: "/icons/ai-images.svg", columns: 4 },
  { slug: "posters", label: "Posters", icon: "/icons/posters.svg", columns: 3 },
  { slug: "stickers", label: "Stickers", icon: "/icons/stickers.svg", columns: 2, phoneColumns: 1 },
] as const satisfies {
  slug: string;
  label: string;
  icon: string;
  columns: number;
  phoneColumns?: number;
}[];

export type CategorySlug = (typeof categories)[number]["slug"];

/** Category list matches the `creo.category` options in the Sanity schema. */
export async function Portfolio({ category }: { category: CategorySlug }) {
  const current = categories.find((c) => c.slug === category) ?? categories[0];
  const creos = await sanityFetch(creosQuery, { category: current.slug });

  return (
    // Desktop: vertical category tabs left of the grid; on wide screens they hang in the left
    // margin, mirroring the round SideActions on the right, so the grid gets the full content width.
    // Phone: the tabs become pills in the toolbar row (`filters`).
    <div className="relative md:flex md:gap-4 wide:block">
      <div className="hidden w-[15.4rem] shrink-0 md:block wide:absolute wide:inset-y-0 wide:right-full wide:mr-4">
        <nav className="sticky top-1 flex flex-col gap-4">
          {categories.map((c) => {
            const isActive = c.slug === current.slug;
            return (
              <Link
                key={c.slug}
                href={`/portfolio/${c.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-2xl px-6 pt-3.5 pb-4 text-2xl leading-6 font-semibold ${hoverLift} ${isActive ? "bg-white text-[#192a58]" : "bg-[#192a58] text-white"}`}
              >
                <MaskIcon src={c.icon} size={32} />
                {c.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="min-w-0 md:flex-1">
        <CreoGrid
          key={current.slug}
          creos={creos}
          columns={current.columns}
          phoneColumns={"phoneColumns" in current ? current.phoneColumns : undefined}
          filters={
            // `contents`: the pills join the toolbar's wrapping row, after the sort button. Figma: sort + 2
            // pills on the first line, the other 3 on the second; pills grow to fill. The break doubles as
            // the 8px row gap (a row-gap would apply on both sides of it).
            <nav className="contents">
              {categories.map((c, i) => {
                const isActive = c.slug === current.slug;
                return (
                  <Fragment key={c.slug}>
                    {i === 2 && <span aria-hidden className="h-3 basis-full" />}
                    <Link
                      href={`/portfolio/${c.slug}`}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex grow basis-0 items-center gap-3 rounded-full px-5.25 whitespace-nowrap py-[0.84375rem] text-[1.3125rem] leading-[1.6875rem] font-semibold ${hoverLift} ${isActive ? "bg-white text-[#192a58]" : "bg-[#192a58] text-white"}`}
                    >
                      <MaskIcon src={c.icon} size={24} />
                      {c.label}
                    </Link>
                  </Fragment>
                );
              })}
            </nav>
          }
        />
      </div>
    </div>
  );
}
