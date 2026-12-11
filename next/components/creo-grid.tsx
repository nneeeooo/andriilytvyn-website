"use client";

import Image, { getImageProps } from "next/image";
import { useTranslations } from "next-intl";
import { preload } from "react-dom";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { track } from "./analytics";
import { usePortfolioSort } from "./portfolio-sort";
import { ScrollCorners } from "./scroll-corners";
import type { CreosQueryResult } from "@/sanity/types";

/** Fewer columns on smaller windows: phone `phone` (default 2), up to lg 3, then the category's own count. */
function useColumns(max: number, phone = 2) {
  const width = useSyncExternalStore(
    (onChange) => {
      addEventListener("resize", onChange);
      return () => removeEventListener("resize", onChange);
    },
    () => innerWidth,
    () => Infinity,
  );
  return Math.min(max, width < 768 ? phone : width < 1024 ? 3 : max);
}

/**
 * Creo grid with the round sort-order toggle. `creos` come newest first.
 * Sort order comes from the portfolio layout (PortfolioSortProvider), which also renders the button.
 */
export function CreoGrid({
  creos,
  columns: maxColumns,
  phoneColumns,
  label,
}: {
  creos: CreosQueryResult;
  columns: number;
  phoneColumns?: number;
  /** Category name: alt text for creos without a title ("Posters 3"). */
  label: string;
}) {
  const list = useTranslations("list");
  const columns = useColumns(maxColumns, phoneColumns);
  const { oldestFirst, reset } = usePortfolioSort();
  // New category (this grid is keyed by it): start newest first.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => reset(), []);
  const sorted = oldestFirst ? creos.toReversed() : creos;

  return (
    <>
      {sorted.length > 0 ? (
        <div>
          <ScrollCorners edge="top" radius="0.75rem" />
          {/* Masonry that keeps reading order across rows: item i goes to column i % columns
              (CSS `columns` would fill each column top to bottom instead). */}
          <div className="flex items-start gap-4.5 md:gap-4">
            {Array.from({ length: columns }, (_, col) => (
              <ul key={col} className="flex min-w-0 flex-1 flex-col gap-4.5 md:gap-4">
                {sorted
                  .filter((_, i) => i % columns === col)
                  .map((creo) => (
                    <li key={creo._id}>
                      <CreoMedia
                        creo={creo}
                        priority={sorted.indexOf(creo) < columns}
                        columns={columns}
                        alt={creo.title || `${label} ${creos.indexOf(creo) + 1}`}
                      />
                    </li>
                  ))}
              </ul>
            ))}
          </div>
          <ScrollCorners edge="bottom" radius="0.75rem" />
        </div>
      ) : (
        <p className="pt-3.5 text-2xl leading-6 text-white/50">{list("comingSoon")}</p>
      )}
    </>
  );
}

/** Clicking a creo opens it in a larger overlay: the video if it has a Vimeo link, else the image. */
function CreoMedia({
  creo,
  priority,
  columns,
  alt,
}: {
  creo: CreosQueryResult[number];
  priority: boolean;
  columns: number;
  alt: string;
}) {
  const t = useTranslations("creo");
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
      alt={alt}
      width={width}
      height={height}
      sizes={`${66 / columns}rem`}
      priority={priority}
      className="h-auto w-full rounded-[1.125rem] md:rounded-xl"
    />
  );
  return (
    <>
      <button
        type="button"
        aria-label={t(src ? "play" : "view", { title: creo.title ?? t(src ? "video" : "image") })}
        onClick={() => {
          setOpen(true);
          track("select_content", {
            content_type: src ? "video" : "image",
            creo_title: creo.title ?? undefined,
          });
        }}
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
          aria-label={creo.title ?? t(src ? "videoTitle" : "imageTitle")}
          onClose={() => setOpen(false)}
          onClick={(e) => (!src || e.target === dialog.current) && dialog.current?.close()}
          className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-md"
        >
          {src ? (
            <iframe
              src={`${src}&autoplay=1`}
              title={creo.title ?? t("videoTitle")}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              referrerPolicy="strict-origin-when-cross-origin"
              style={{ aspectRatio: ratio, width: fit }}
              className="block rounded-2xl"
            />
          ) : (
            <Image
              src={creo.image ?? ""}
              alt={alt}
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
