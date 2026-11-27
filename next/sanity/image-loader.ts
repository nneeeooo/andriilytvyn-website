import type { ImageLoaderProps } from "next/image";

/**
 * Global next/image loader: Sanity CDN does the resizing (keeps the Vercel image optimizer,
 * capped at 5k transformations/month on Hobby, out of the loop). Local files are served as is.
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  if (!src.startsWith("https://cdn.sanity.io/")) return `${src}?w=${width}`;
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("fit", "max");
  url.searchParams.set("auto", "format");
  return url.href;
}
