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
      inert={!open}
      // Open: same height as the round buttons next to it; card color like the items below.
      // The transition list comes from the target state: opening leaves `visibility` out so the input is
      // visible (and focusable) at once; closing includes it so the bar stays visible until it has collapsed.
      className={`block w-full rounded-xl bg-[#192a58] px-6 text-2xl leading-7 font-medium text-white outline-none duration-300 ease-out placeholder:text-white/50 [&::-webkit-search-cancel-button]:hidden ${
        open
          ? "sticky top-1 z-10 mb-4 h-[3.625rem] transition-[height,margin,opacity,translate]"
          : "invisible mb-0 h-0 -translate-y-2 opacity-0 transition-[height,margin,opacity,translate,visibility]"
      }`}
    />
  );
}
