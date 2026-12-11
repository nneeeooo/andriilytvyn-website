"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { track } from "./analytics";

/** Typing pause before a search counts as one GA `view_search_results` (no event per keystroke). */
const searchTrackDelay = 1500;

/**
 * `?q=` search param as state. Writes with history.replaceState: Next keeps useSearchParams in sync,
 * and typing doesn't trigger server requests or new history entries.
 * Reading search params needs a <Suspense> boundary above (they're unknown while prerendering).
 */
export function useUrlQuery() {
  const params = useSearchParams();
  const pathname = usePathname();
  const query = params.get("q") ?? "";
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function setQuery(value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set("q", value);
    else next.delete("q");
    const search = next.toString();
    window.history.replaceState(null, "", search ? `${pathname}?${search}` : pathname);

    clearTimeout(timer.current);
    const term = value.trim();
    if (term.length >= 2) {
      timer.current = setTimeout(
        () => track("view_search_results", { search_term: term }),
        searchTrackDelay,
      );
    }
  }

  return { query, setQuery };
}
