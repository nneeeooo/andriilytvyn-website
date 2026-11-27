"use client";

import { hoverLift } from "./hover";
import Image from "next/image";
import { useState } from "react";
import { SideActions, SortButton } from "./round-button";
import { ScrollCorners } from "./scroll-corners";
import type { CreosQueryResult } from "@/sanity/types";

/** Creo grid with the round sort-order toggle. `creos` come newest first. */
export function CreoGrid({ creos }: { creos: CreosQueryResult }) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const sorted = oldestFirst ? creos.toReversed() : creos;

  return (
    <>
      {sorted.length > 0 ? (
        <div>
          <ScrollCorners edge="top" radius="0.75rem" />
          <ul className="grid grid-cols-3 gap-4">
            {sorted.map((creo) => (
              <li key={creo._id} className={hoverLift}>
                <Image
                  src={creo.image ?? ""}
                  alt={creo.title ?? ""}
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
