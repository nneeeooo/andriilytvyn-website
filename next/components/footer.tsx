import { CookieSettings } from "./analytics";
import { hoverLift } from "./hover";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const item = `inline-block text-nowrap ${hoverLift}`;

export function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="relative isolate flex flex-col-reverse items-center gap-2.25 px-3 py-9 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[#192a58]/50 text-2xl leading-[1.875rem] font-semibold text-white/30 md:flex-row md:items-start md:justify-between md:gap-8 md:px-0 md:py-14 md:leading-6">
      {/* Phone: centered, balanced lines. From md: one line; the links take what is left. */}
      <p className="text-center text-balance select-text md:shrink-0 md:text-left md:text-nowrap">
        {t("copyright")}
      </p>
      {/* Links wrap onto new rows when the text is long (Ukrainian), so no dot separators to dangle. */}
      <nav className="flex flex-wrap justify-center gap-x-4.5 gap-y-1 md:justify-end md:gap-x-6">
        <Link href="/copyright" className={item}>
          {t("copyrightNotice")}
        </Link>
        <Link href="/privacy" className={item}>
          {t("privacy")}
        </Link>
        <CookieSettings className={item} />
      </nav>
    </footer>
  );
}
