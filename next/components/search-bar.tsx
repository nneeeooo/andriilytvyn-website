"use client";

import { useEffect, useRef } from "react";

/**
 * Always mounted so it can animate both ways: open grows to full height (pushing the list down) while
 * fading and sliding in; closed collapses to 0 height, invisible and inert.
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
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && focusWhenOpened) ref.current?.focus({ preventScroll: true });
  }, [open, focusWhenOpened]);

  return (
    <input
      ref={ref}
      type="search"
      aria-label="Search"
      placeholder="Search..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      // Phone and narrower windows: always shown (pill, 36px). Wide: collapses when closed.
      // Open: same height as the round buttons next to it; card color like the items below.
      // The transition list comes from the target state: opening leaves `visibility` out so the input is
      // visible (and focusable) at once; closing includes it so the bar stays visible until it has collapsed.
      className={`block h-[3.375rem] min-w-0 flex-1 rounded-full bg-[#1b2e60] px-6 text-[1.3125rem] leading-7 md:text-2xl md:rounded-xl md:bg-[#192a58] font-medium text-white outline-none md:duration-300 md:ease-out placeholder:text-white/50 [&::-webkit-search-cancel-button]:hidden ${
        open
          ? "md:h-[3.625rem] md:transition-[height,opacity,translate]"
          : "md:invisible md:h-0 md:-translate-y-2 md:opacity-0 md:transition-[height,opacity,translate,visibility]"
      }`}
    />
  );
}
