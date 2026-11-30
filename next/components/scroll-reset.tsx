"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * The page scrolls inside PageShell's #page-scroll area, not the window, so Next's own
 * scroll-to-top on navigation does nothing. Reset that area whenever the path changes.
 */
export function ScrollReset() {
  const pathname = usePathname();
  useEffect(() => {
    // Wait two frames: Next scrolls the new segment into view after commit, which would undo this.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() =>
        document.getElementById("page-scroll")?.scrollTo({ top: 0 }),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  return null;
}
