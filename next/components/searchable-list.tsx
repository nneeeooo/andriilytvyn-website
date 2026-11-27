"use client";

import { Suspense, useState } from "react";
import { RoundButton, SideActions, SortButton } from "./round-button";
import { ScrollCorners } from "./scroll-corners";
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
 * List with the round side actions: search (?q= in the URL), filter (not wired yet) and sort.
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
  const [searchOpen, setSearchOpen] = useState(query !== "");
  const [openedByClick, setOpenedByClick] = useState(false);
  const [oldestFirst, setOldestFirst] = useState(false);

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
      <SearchBar
        open={searchOpen}
        value={query}
        onChange={(v) => setQuery?.(v)}
        focusWhenOpened={openedByClick}
      />
      {visible.length > 0 ? (
        children(visible)
      ) : (
        <p className="pt-3.5 text-2xl leading-6 text-white/50">Nothing found.</p>
      )}
      <ScrollCorners edge="bottom" radius="1rem" />

      <SideActions>
        <RoundButton
          icon={searchOpen ? "/icons/close.svg" : "/icons/search.svg"}
          label={searchOpen ? "Close search" : "Search"}
          active={searchOpen}
          onClick={toggleSearch}
        />
        <RoundButton icon="/icons/filter.svg" label="Filter" />
        <SortButton oldestFirst={oldestFirst} onToggle={() => setOldestFirst((v) => !v)} />
      </SideActions>
    </div>
  );
}
