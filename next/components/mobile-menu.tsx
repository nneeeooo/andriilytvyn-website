"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { MaskIcon } from "./mask-icon";
import { ActiveNavLinks } from "./nav-links";
import { pageBackground } from "./scroll-corners";

/**
 * Phone header: wraps the header bar and adds the title (left), the menu button (right) and the
 * drop-down menu.
 * Open: nav links slide out under the bar, the page behind is dimmed and blurred.
 * Closes on a link click, a click outside, or Esc.
 */
export function MobileMenu({ children }: { children: React.ReactNode }) {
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
    <div className="relative z-40" style={open ? { background: pageBackground } : undefined}>
      {children}
      <div className="absolute top-9 left-9 flex h-9 items-center md:hidden">
        <Suspense fallback={<Title />}>
          <RoutedTitle menuOpen={open} />
        </Suspense>
      </div>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="absolute top-9 right-9 flex cursor-pointer text-[#f8f8f8] md:hidden"
      >
        <MaskIcon src={open ? "/icons/menu-close.svg" : "/icons/menu.svg"} size={36} />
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
      {open && (
        <>
          {/* Click on a link (event bubbles up from the <a>) closes the menu. */}
          {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
          <div
            id="mobile-menu"
            onClick={() => setOpen(false)}
            className="absolute inset-x-0 top-full px-9 pb-10.5 md:hidden"
            style={{ background: pageBackground }}
          >
            <ActiveNavLinks vertical />
          </div>
        </>
      )}
    </div>
  );
}

const sectionNames: Record<string, string> = {
  portfolio: "Portfolio",
  projects: "Projects",
  blog: "Blog",
  copyright: "Copyright",
  privacy: "Privacy",
  resume: "Resume",
};

/** Section from the first URL segment; "Menu" while the menu is open. */
function RoutedTitle({ menuOpen }: { menuOpen: boolean }) {
  const segment = usePathname().split("/")[1];
  return <Title section={menuOpen ? "Menu" : sectionNames[segment]} />;
}

/** Home: full name. Elsewhere: "AL > Section" breadcrumb (Figma: Stretch Pro 18/18, gap 10). */
function Title({ section }: { section?: string }) {
  const text =
    "font-(family-name:--font-stretch-pro) text-[1.6875rem] leading-[1.6875rem] text-[#f8f8f8]";
  return section ? (
    <span className="flex items-center gap-3.75">
      <Link href="/" className={text} aria-label="Home">
        AL
      </Link>
      <MaskIcon src="/icons/chevron.svg" size={27} className="text-[#f8f8f8]" />
      <span className={text}>{section}</span>
    </span>
  ) : (
    <Link href="/" className={text}>
      Andrii Lytvyn
    </Link>
  );
}
