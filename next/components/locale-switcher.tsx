"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const labels = {
  en: { flag: "🇬🇧", text: "ENG" },
  uk: { flag: "🇺🇦", text: "УКР" },
} as const;

/** Language toggle: a link to the current page in the other locale. Phone: flag only; from md: flag + name. */
export function LocaleSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");
  const other = routing.locales.find((l) => l !== locale) ?? routing.defaultLocale;
  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      data-event="language_switch"
      data-event-source={other}
      aria-label={t("language")}
      className={`text-2xl max-md:text-[2.25rem] max-md:leading-none font-semibold text-[#f8f8f8]/70 transition-[color,translate] duration-200 hover:-translate-y-1 hover:text-[#f8f8f8] ${className}`}
    >
      {/* Both labels share one grid cell (the other invisible), so the width is the wider of the two. */}
      <span className="inline-grid whitespace-nowrap">
        {routing.locales.map((l) => (
          <span
            key={l}
            className={`col-start-1 row-start-1 ${l === other ? "" : "invisible"}`}
            aria-hidden={l !== other}
          >
            {labels[l].flag}
            <span className="max-md:hidden"> {labels[l].text}</span>
          </span>
        ))}
      </span>
    </Link>
  );
}
