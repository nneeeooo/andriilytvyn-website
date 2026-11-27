"use client";

import { hoverLift } from "./hover";
import Image from "next/image";
import { useState } from "react";
import { SideActions, SortButton } from "./round-button";
import { ScrollCorners } from "./scroll-corners";

/** Creo grid with the round sort-order toggle. `items` come newest first. */
export function CreoGrid({ items }: { items: readonly string[] }) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const sorted = oldestFirst ? items.toReversed() : items;

  return (
    <>
      {sorted.length > 0 ? (
        <div>
          <ScrollCorners edge="top" radius="0.75rem" />
          <ul className="grid grid-cols-3 gap-4">
            {sorted.map((src, i) => (
              <li key={`${i}-${src}`} className={hoverLift}>
                <Image
                  src={src}
                  alt=""
                  width={1080}
                  height={1920}
                  sizes="22rem"
                  className="aspect-9/16 w-full rounded-xl object-cover"
                />
              </li>
            ))}
          </ul>
          <ScrollCorners edge="bottom" radius="0.75rem" />
        </div>
      ) : (
        <p className="pt-3.5 text-2xl leading-6 text-white/50">Coming soon.</p>
      )}

      <SideActions>
        <SortButton oldestFirst={oldestFirst} onToggle={() => setOldestFirst((v) => !v)} />
      </SideActions>
    </>
  );
}
