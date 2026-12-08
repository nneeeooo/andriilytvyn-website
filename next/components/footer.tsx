import { hoverLift } from "./hover";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="relative isolate flex flex-col-reverse items-center gap-2.25 px-3 py-9 before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[#192a58]/50 text-2xl leading-[1.875rem] font-semibold text-white/30 md:flex-row md:items-start md:justify-between md:px-0 md:py-14 md:leading-6">
      <p className="select-text">{t("copyright")}</p>
      <nav className="flex gap-3">
        <Link href="/copyright" className={`inline-block ${hoverLift}`}>
          {t("copyrightNotice")}
        </Link>
        <span aria-hidden>·</span>
        <Link href="/privacy" className={`inline-block ${hoverLift}`}>
          {t("privacy")}
        </Link>
      </nav>
    </footer>
  );
}
