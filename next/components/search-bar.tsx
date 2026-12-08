"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

/**
 * Always mounted so it can animate both ways: open grows to full height (pushing the list down) while
 * fading and sliding in; closed collapses to 0 height, invisible and inert. Animates only when
 * `open` toggles, not when a resize crosses 900px (phone bar shown <-> desktop bar collapsed).
 */
export function SearchBar({
  open,
  value,
  onChange,
  focusWhenOpened,
}: {
  open: boolean;
  value: string;
  onChange: (value: string) => void;
  focusWhenOpened?: boolean;
}) {
  const t = useTranslations("list");
  const ref = useRef<HTMLInputElement>(null);
  const [animate, setAnimate] = useState(false);
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    setAnimate(true);
  }

  useEffect(() => {
    const query = matchMedia("(width >= 900px)");
    const onChange = () => setAnimate(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (open && focusWhenOpened) ref.current?.focus({ preventScroll: true });
  }, [open, focusWhenOpened]);

  return (
    <input
      ref={ref}
      type="search"
      aria-label={t("search")}
      placeholder={t("searchPlaceholder")}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      // Phone and narrower windows: always shown (pill, 36px). Wide: collapses when closed.
      // Open: same height as the round buttons next to it; card color like the items below.
      // The transition list comes from the target state: opening leaves `visibility` out so the input is
      // visible (and focusable) at once; closing includes it so the bar stays visible until it has collapsed.
      className={`block h-[3.375rem] min-w-0 select-text md:max-[900px]:h-[3.625rem] flex-1 rounded-full bg-[#192a58] px-6 text-[1.3125rem] leading-7 md:text-2xl font-medium text-white outline-none placeholder:text-white/50 [&::-webkit-search-cancel-button]:hidden ${animate ? "min-[900px]:duration-300 min-[900px]:ease-out" : ""} ${
        open
          ? `min-[900px]:h-[3.625rem] ${animate ? "min-[900px]:transition-[height,opacity,translate]" : ""}`
          : `min-[900px]:invisible min-[900px]:h-0 min-[900px]:-translate-y-2 min-[900px]:opacity-0 ${animate ? "min-[900px]:transition-[height,opacity,translate,visibility]" : ""}`
      }`}
    />
  );
}
