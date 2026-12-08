"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { categories } from "./categories";
import { hoverLift } from "./hover";
import { MaskIcon } from "./mask-icon";

const variants = {
  /** Desktop: vertical tabs. */
  tabs: {
    link: "gap-2.5 rounded-2xl px-6 pt-3.5 pb-4 text-2xl leading-6",
    icon: 32,
  },
  /** Phone: pills that wrap and grow to fill each line (parent is the flex-wrap row). */
  pills: {
    link: "grow gap-3 rounded-full px-5.25 py-[0.84375rem] text-[1.3125rem] leading-[1.6875rem] whitespace-nowrap",
    icon: 24,
  },
};

type Variant = keyof typeof variants;

/** Category links with the current one (from the URL; /portfolio = the first) highlighted. */
export function ActiveCategoryNav({ variant }: { variant: Variant }) {
  const slug = usePathname().split("/")[2] ?? categories[0].slug;
  return <CategoryNav variant={variant} active={slug} />;
}

export function CategoryNav({ variant, active }: { variant: Variant; active?: string }) {
  const { link, icon } = variants[variant];
  const t = useTranslations("categories");
  return categories.map((c) => {
    const isActive = c.slug === active;
    return (
      <Link
        key={c.slug}
        href={`/portfolio/${c.slug}`}
        aria-current={isActive ? "page" : undefined}
        className={`flex items-center font-semibold ${link} ${hoverLift} ${isActive ? "bg-white text-[#192a58]" : "bg-[#192a58] text-white"}`}
      >
        <MaskIcon src={c.icon} size={icon} />
        {t(c.slug)}
      </Link>
    );
  });
}
