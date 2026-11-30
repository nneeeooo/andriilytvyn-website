"use client";

import { createContext, use, useState } from "react";
import { SideActions, SortButton } from "./round-button";

type Sort = { oldestFirst: boolean; toggle: () => void; reset: () => void };

const SortContext = createContext<Sort>({ oldestFirst: false, toggle: () => {}, reset: () => {} });

/**
 * Portfolio sort order, owned by the layout so the sort button stays mounted while the grid (page)
 * reloads. The grid calls `reset` when it mounts for a new category (back to newest first).
 */
export function PortfolioSortProvider({ children }: { children: React.ReactNode }) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const value: Sort = {
    oldestFirst,
    toggle: () => setOldestFirst((v) => !v),
    reset: () => setOldestFirst(false),
  };
  return <SortContext value={value}>{children}</SortContext>;
}

export function usePortfolioSort() {
  return use(SortContext);
}

/** The round sort button (SideActions: first in the phone pills row, right of the grid from 900px). */
export function PortfolioSortButton() {
  const { oldestFirst, toggle } = usePortfolioSort();
  return (
    <SideActions>
      <SortButton oldestFirst={oldestFirst} onToggle={toggle} />
    </SideActions>
  );
}
