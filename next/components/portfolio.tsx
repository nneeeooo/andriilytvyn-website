import { hoverLift } from "./hover";
import Link from "next/link";
import { CreoGrid } from "./creo-grid";
import { MaskIcon } from "./mask-icon";

export const categories = [
  {
    slug: "ai-video",
    label: "AI video",
    icon: "/icons/ai-video.svg",
    // Newest first. TEMP: repeated 4x to test scrolling.
    items: Array.from({ length: 4 }, () => [
      "/portfolio/creo-4.jpg",
      "/portfolio/creo-5.jpg",
      "/portfolio/creo-2.png",
      "/portfolio/creo-6.jpg",
    ]).flat(),
  },
  { slug: "static-creo", label: "Static creo", icon: "/icons/static-creo.svg", items: [] },
  { slug: "ai-images", label: "AI images", icon: "/icons/ai-images.svg", items: [] },
  { slug: "print-media", label: "Print media", icon: "/icons/print-media.svg", items: [] },
] as const satisfies { slug: string; label: string; icon: string; items: readonly string[] }[];

export type CategorySlug = (typeof categories)[number]["slug"];

export function Portfolio({ category }: { category: CategorySlug }) {
  const current = categories.find((c) => c.slug === category) ?? categories[0];

  return (
    <div className="relative grid grid-cols-[15.4rem_1fr] items-start gap-4">
      <nav className="sticky top-0 flex flex-col gap-4">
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

      <CreoGrid key={current.slug} items={current.items} />
    </div>
  );
}
