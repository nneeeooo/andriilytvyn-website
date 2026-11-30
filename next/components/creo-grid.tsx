"use client";

import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { SideActions, SortButton } from "./round-button";
import { ScrollCorners } from "./scroll-corners";
import type { CreosQueryResult } from "@/sanity/types";

/** Creo grid with the round sort-order toggle. `creos` come newest first. */
export function CreoGrid({ creos, columns }: { creos: CreosQueryResult; columns: number }) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const sorted = oldestFirst ? creos.toReversed() : creos;

  // Next keeps the state of pages you navigate away from (React <Activity>); reset the sort when hidden.
  useEffect(() => () => setOldestFirst(false), []);

  return (
    <>
      {sorted.length > 0 ? (
        <div>
          <ScrollCorners edge="top" radius="0.75rem" />
          {/* Masonry that keeps reading order across rows: item i goes to column i % columns
              (CSS `columns` would fill each column top to bottom instead). */}
          <div className="flex items-start gap-4">
            {Array.from({ length: columns }, (_, col) => (
              <ul key={col} className="flex flex-1 flex-col gap-4">
                {sorted
                  .filter((_, i) => i % columns === col)
                  .map((creo) => (
                    <li key={creo._id}>
                      <CreoMedia
                        creo={creo}
                        priority={sorted.indexOf(creo) < columns}
                        columns={columns}
                      />
                    </li>
                  ))}
              </ul>
            ))}
          </div>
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

/** Clicking a creo opens it in a larger overlay: the video if it has a Vimeo link, else the image. */
function CreoMedia({
  creo,
  priority,
  columns,
}: {
  creo: CreosQueryResult[number];
  priority: boolean;
  columns: number;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const src = vimeoSrc(creo.vimeo);
  const width = creo.width ?? 1080;
  const height = creo.height ?? 1920;

  const ratio = `${width} / ${height}`;
  const fit = `min(90vw, calc(90vh * ${width} / ${height}))`;

  /** Warm the cache with the overlay-size image so opening it is instant. */
  function preloadFull() {
    if (src || !creo.image) return;
    const { props } = getImageProps({ src: creo.image, alt: "", width, height, sizes: "90vw" });
    preload(props.src, { as: "image", imageSrcSet: props.srcSet, imageSizes: "90vw" });
  }

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  const image = (
    <Image
      src={creo.image ?? ""}
      alt={creo.title ?? ""}
      width={width}
      height={height}
      sizes={`${66 / columns}rem`}
      priority={priority}
      className="h-auto w-full rounded-xl"
    />
  );
  return (
    <>
      <button
        type="button"
        aria-label={`${src ? "Play" : "View"} ${creo.title ?? (src ? "video" : "image")}`}
        onClick={() => setOpen(true)}
        onPointerEnter={preloadFull}
        onFocus={preloadFull}
        className="block w-full cursor-pointer"
      >
        {image}
      </button>
      {open && (
        // Esc closes natively; the click handler only adds close-on-backdrop.
        // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <dialog
          ref={dialog}
          aria-label={creo.title ?? (src ? "Video" : "Image")}
          onClose={() => setOpen(false)}
          onClick={(e) => (!src || e.target === dialog.current) && dialog.current?.close()}
          className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-md"
        >
          {src ? (
            <iframe
              src={`${src}&autoplay=1`}
              title={creo.title ?? "Video"}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
              style={{ aspectRatio: ratio, width: fit }}
              className="block rounded-2xl"
            />
          ) : (
            <Image
              src={creo.image ?? ""}
              alt={creo.title ?? ""}
              width={width}
              height={height}
              sizes="90vw"
              style={{ aspectRatio: ratio, width: fit }}
              className="block rounded-2xl"
            />
          )}
        </dialog>
      )}
    </>
  );
}

/** Vimeo page or player URL -> player URL (keeps the unlisted `h` hash; `dnt=1` = no tracking cookies). */
function vimeoSrc(url: string | null) {
  const m = url?.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([\da-f]+))?(?:.*[?&]h=([\da-f]+))?/);
  if (!m) return undefined;
  const h = m[2] ?? m[3];
  return `https://player.vimeo.com/video/${m[1]}?${h ? `h=${h}&` : ""}dnt=1&autopause=0&title=0&byline=0&portrait=0`;
}
