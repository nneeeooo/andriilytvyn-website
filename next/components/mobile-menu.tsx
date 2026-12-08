"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Suspense, useEffect, useState } from "react";
import { LocaleSwitcher } from "./locale-switcher";
import { MaskIcon } from "./mask-icon";
import { ActiveNavLinks, NavLinks } from "./nav-links";
import { pageBackground } from "./scroll-corners";

/**
 * Phone header: wraps the header bar and adds the title (left), the menu button (right) and the
 * drop-down menu.
 * Open: nav links slide out under the bar, the page behind is dimmed and blurred.
 * Closes on a link click, a click outside, or Esc.
 */
export function MobileMenu({ children }: { children: React.ReactNode }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    // Block scrolling while the menu covers the page: the page scroll area (PageShell) and the
    // document, plus touch/wheel gestures (iOS Safari ignores overflow: hidden on its own).
    const scroller = document.getElementById("page-scroll");
    const root = document.documentElement;
    scroller?.style.setProperty("overflow-y", "hidden");
    root.style.setProperty("overflow", "hidden");
    const block = (e: Event) => e.preventDefault();
    addEventListener("touchmove", block, { passive: false });
    addEventListener("wheel", block, { passive: false });
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("touchmove", block);
      removeEventListener("wheel", block);
      scroller?.style.removeProperty("overflow-y");
      root.style.removeProperty("overflow");
    };
  }, [open]);

  return (
    <div className="relative z-40">
      {children}
      {/* Closed-state header bar (phone): page title + menu button. */}
      <div className="absolute top-9 left-9 flex h-9 items-center md:hidden">
        <Suspense fallback={<Title />}>
          <RoutedTitle />
        </Suspense>
      </div>
      <div className="absolute top-9 right-24 flex h-9 items-center md:hidden">
        <Suspense>
          <LocaleSwitcher />
        </Suspense>
      </div>
      <button
        type="button"
        aria-label={t("menu")}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="absolute top-9 right-9 flex cursor-pointer text-[#f8f8f8] md:hidden"
      >
        <MaskIcon src="/icons/menu.svg" size={36} />
      </button>
      {/* Backdrop stays mounted so the dim + blur can fade both in and out; `visibility` (in the
          transition list) keeps it clickable only while open. */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-x-0 top-30 bottom-0 -z-10 touch-none bg-black/50 transition-[opacity,backdrop-filter,visibility] duration-300 ease-out md:hidden ${
          open ? "opacity-100 backdrop-blur-sm" : "invisible opacity-0 backdrop-blur-none"
        }`}
      />
      {/* The open menu: one sheet with its own header bar (name + close) and the links, laid over the
          original header; the whole sheet slides down in from above the screen, and back up out (no fade). Always mounted so
          it can animate out; `invisible` (in the transition list) keeps it out of tab order and clicks
          when closed. Any link click inside (name, sections) closes it. */}
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <div
        id="mobile-menu"
        onClick={(e) => (e.target as HTMLElement).closest("a, button") && setOpen(false)}
        className={`absolute inset-x-0 top-0 pb-6.75 transition-[translate,visibility] duration-300 ease-out md:hidden ${
          open ? "translate-y-0" : "invisible -translate-y-full"
        }`}
        style={{ background: pageBackground }}
      >
        <div className="flex min-h-30 items-start justify-between px-9 pt-9">
          <div className="flex h-9 items-center">
            <Title />
          </div>
          <div className="absolute top-9 right-24 flex h-9 items-center">
            <Suspense>
              <LocaleSwitcher />
            </Suspense>
          </div>
          <button
            type="button"
            aria-label={t("closeMenu")}
            className="flex cursor-pointer text-[#f8f8f8]"
          >
            <MaskIcon src="/icons/menu-close.svg" size={36} />
          </button>
        </div>
        <div className="-mt-5.25">
          <Suspense fallback={<NavLinks vertical />}>
            <ActiveNavLinks vertical />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

const sections = ["portfolio", "projects", "blog"];

/** Section from the first URL segment (main sections only, others show the name). */
function RoutedTitle() {
  const t = useTranslations("nav");
  const id = usePathname().split("/")[1];
  return <Title section={sections.includes(id) ? t(id) : undefined} />;
}

/** Home: full name. Main sections: "AL > Section" breadcrumb. Menu open: full name. (Stretch Pro 18/18, gap 10.) */
function Title({ section }: { section?: string }) {
  const t = useTranslations("nav");
  const text = "font-logo text-[1.6875rem] leading-[1.6875rem] text-[#f8f8f8]";
  return section ? (
    <span className="flex items-center gap-3.75">
      <Link href="/" className={text} aria-label={t("home")}>
        {t("initials")}
      </Link>
      <MaskIcon src="/icons/chevron.svg" size={27} className="text-[#f8f8f8]" />
      <span className={text}>{section}</span>
    </span>
  ) : (
    <Link href="/" className={`flex ${text}`}>
      {t("siteName")}
    </Link>
  );
}
