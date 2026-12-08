import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Suspense } from "react";
import { hoverLift } from "./hover";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileMenu } from "./mobile-menu";
import { ActiveNavLinks, NavLinks } from "./nav-links";
import { RemImage } from "./rem-image";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  return (
    <MobileMenu>
      <header className="flex min-h-30 items-center justify-between px-9 pt-9 pb-12 md:min-h-0 md:items-start md:px-18 min-[900px]:max-wide:px-22 md:pt-16 md:pb-15">
        {/* Phone: MobileMenu draws the title (breadcrumb) instead. */}
        <Link href="/" className={`hidden md:flex ${hoverLift}`}>
          {/* The logo SVG is Latin only: Ukrainian sets the name as text in the logo font instead. */}
          {locale === "uk" ? (
            <span className="font-logo text-[1.8125rem] leading-none whitespace-nowrap text-[#f8f8f8]">
              {t("siteName")}
            </span>
          ) : (
            <RemImage src="/logo.svg" alt={t("siteName")} w={287} h={29} priority />
          )}
        </Link>
        {/* The active link depends on the URL, which isn't known while prerendering some routes. */}
        <div className="hidden items-center gap-12 md:flex">
          <Suspense fallback={<NavLinks />}>
            <ActiveNavLinks />
          </Suspense>
          <Suspense>
            <LocaleSwitcher />
          </Suspense>
        </div>
      </header>
    </MobileMenu>
  );
}
