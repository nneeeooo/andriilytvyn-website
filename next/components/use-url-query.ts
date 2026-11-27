"use client";

import { usePathname, useSearchParams } from "next/navigation";

/**
 * `?q=` search param as state. Writes with history.replaceState: Next keeps useSearchParams in sync,
 * and typing doesn't trigger server requests or new history entries.
 * Reading search params needs a <Suspense> boundary above (they're unknown while prerendering).
 */
export function useUrlQuery() {
  const params = useSearchParams();
  const pathname = usePathname();
  const query = params.get("q") ?? "";

  function setQuery(value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set("q", value);
    else next.delete("q");
    const search = next.toString();
    window.history.replaceState(null, "", search ? `${pathname}?${search}` : pathname);
  }

  return { query, setQuery };
}
