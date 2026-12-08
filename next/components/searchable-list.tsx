"use client";

import { useTranslations } from "next-intl";
import { Suspense, useEffect, useState } from "react";
import { RoundButton, SideActions, SortButton } from "./round-button";
import { pageBackground, ScrollCorners } from "./scroll-corners";
import { SearchBar } from "./search-bar";
import { useUrlQuery } from "./use-url-query";

type Props<T> = {
  /** Newest first. */
  items: T[];
  /** Does the item match the (lowercased) search text? */
  matches: (item: T, query: string) => boolean;
  /** Renders the visible items. */
  children: (items: T[]) => React.ReactNode;
};

/**
 * List with the round side actions: search (?q= in the URL) and sort.
 * Search params are unknown while prerendering, so the prerendered HTML is the unfiltered list.
 */
export function SearchableList<T>(props: Props<T>) {
  return (
    <Suspense fallback={<ListView {...props} query="" />}>
      <ListFromUrl {...props} />
    </Suspense>
  );
}

function ListFromUrl<T>(props: Props<T>) {
  const { query, setQuery } = useUrlQuery();
  return <ListView {...props} query={query} setQuery={setQuery} />;
}

function ListView<T>({
  items,
  matches,
  children,
  query,
  setQuery,
}: Props<T> & { query: string; setQuery?: (value: string) => void }) {
  const t = useTranslations("list");
  const [searchOpen, setSearchOpen] = useState(query !== "");
  const [openedByClick, setOpenedByClick] = useState(false);
  const [oldestFirst, setOldestFirst] = useState(false);

  // Next keeps the state of pages you navigate away from (React <Activity>). Hiding runs this cleanup,
  // so coming back shows the defaults: search closed, newest first.
  useEffect(
    () => () => {
      setSearchOpen(false);
      setOldestFirst(false);
    },
    [],
  );

  const q = query.trim().toLowerCase();
  const found = q ? items.filter((item) => matches(item, q)) : items;
  const visible = oldestFirst ? found.toReversed() : found;

  function toggleSearch() {
    if (searchOpen) setQuery?.("");
    setOpenedByClick(!searchOpen);
    setSearchOpen(!searchOpen);
  }

  return (
    <div className="relative">
      <ScrollCorners edge="top" radius="1rem" />
      {/* Toolbar pinned under the header: the round buttons (right of the content from md, at the
          start of the row otherwise) and the search bar. While it shows something over the list (search
          open, or buttons in the row), its backdrop (page background, reaching up over the 0.25rem lift
          gap) hides items scrolling under it, and a second set of corners rounds the list edge right below. */}
      <div
        className={`sticky top-1 z-20 flex items-start gap-3 before:absolute before:inset-x-0 before:-top-1 before:bottom-0 before:-z-10 before:[background:var(--page-bg)] ${
          searchOpen ? "pb-6 min-[900px]:pb-4" : "pb-6 min-[900px]:pb-0 min-[900px]:before:hidden"
        }`}
        style={{ "--page-bg": pageBackground } as React.CSSProperties}
      >
        <SideActions>
          {/* Phone: the search field is always shown, so only desktop gets the toggle. */}
          <RoundButton
            className="max-[900px]:hidden"
            icon={searchOpen ? "/icons/close.svg" : "/icons/search.svg"}
            label={searchOpen ? t("closeSearch") : t("search")}
            active={searchOpen}
            onClick={toggleSearch}
          />
          <SortButton oldestFirst={oldestFirst} onToggle={() => setOldestFirst((v) => !v)} />
        </SideActions>
        <SearchBar
          open={searchOpen}
          value={query}
          onChange={(v) => setQuery?.(v)}
          focusWhenOpened={openedByClick}
        />
        <div className={`absolute inset-x-0 -bottom-1 ${searchOpen ? "" : "min-[900px]:hidden"}`}>
          <ScrollCorners edge="top" radius="1rem" />
        </div>
      </div>
      {visible.length > 0 ? (
        children(visible)
      ) : (
        <p className="pt-3.5 text-2xl leading-6 text-white/50">{t("nothingFound")}</p>
      )}
      <ScrollCorners edge="bottom" radius="1rem" />
    </div>
  );
}
