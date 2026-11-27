"use client";

import Image from "next/image";
import { useState } from "react";
import { MaskIcon } from "./mask-icon";

/** Creo grid with the round sort-order toggle. `items` come newest first. */
export function CreoGrid({ items }: { items: readonly string[] }) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const sorted = oldestFirst ? items.toReversed() : items;

  return (
    <>
      {sorted.length > 0 ? (
        <ul className="grid grid-cols-3 gap-4">
          {sorted.map((src) => (
            <li key={src}>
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
      ) : (
        <p className="pt-3.5 text-2xl leading-6 text-white/50">Coming soon.</p>
      )}

      <button
        type="button"
        aria-label={oldestFirst ? "Sorted oldest first" : "Sorted newest first"}
        aria-pressed={oldestFirst}
        title={oldestFirst ? "Oldest first" : "Newest first"}
        onClick={() => setOldestFirst((v) => !v)}
        className={`absolute top-0 left-full ml-4 flex size-14 cursor-pointer items-center justify-center rounded-[4rem] ${oldestFirst ? "bg-white text-[#192a58]" : "bg-[#1b2e60] text-white"}`}
      >
        <MaskIcon src="/icons/sort.svg" size={24} className={oldestFirst ? "-scale-y-100" : ""} />
      </button>
    </>
  );
}
