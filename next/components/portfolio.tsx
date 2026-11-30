import { hoverLift } from "./hover";
import Link from "next/link";
import { CreoGrid } from "./creo-grid";
import { MaskIcon } from "./mask-icon";
import { sanityFetch } from "@/sanity/fetch";
import { creosQuery } from "@/sanity/queries";

export const categories = [
  { slug: "ai-video", label: "AI video", icon: "/icons/ai-video.svg", columns: 4 },
  { slug: "static-creo", label: "Static creo", icon: "/icons/static-creo.svg", columns: 4 },
  { slug: "ai-images", label: "AI images", icon: "/icons/ai-images.svg", columns: 4 },
  { slug: "print-media", label: "Print media", icon: "/icons/print-media.svg", columns: 3 },
  { slug: "stickers", label: "Stickers", icon: "/icons/stickers.svg", columns: 2 },
] as const satisfies { slug: string; label: string; icon: string; columns: number }[];

export type CategorySlug = (typeof categories)[number]["slug"];

/** Category list matches the `creo.category` options in the Sanity schema. */
export async function Portfolio({ category }: { category: CategorySlug }) {
  const current = categories.find((c) => c.slug === category) ?? categories[0];
  const creos = await sanityFetch(creosQuery, { category: current.slug });

  return (
    // Category tabs hang in the left margin, mirroring the round SideActions on the right,
    // so the creo grid gets the full content width.
    <div className="relative">
      <div className="absolute inset-y-0 right-full mr-4 w-[15.4rem]">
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

      <CreoGrid key={current.slug} creos={creos} columns={current.columns} />
    </div>
  );
}
