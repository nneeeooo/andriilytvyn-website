/** Portfolio categories, in tab order (the first is the /portfolio default); must match the `creo.category` options in the Sanity schema. */
export const categories = [
  { slug: "posters", icon: "/icons/posters.svg", columns: 3 },
  { slug: "ai-video", icon: "/icons/ai-video.svg", columns: 4 },
  { slug: "static-creo", icon: "/icons/static-creo.svg", columns: 4 },
  { slug: "ai-images", icon: "/icons/ai-images.svg", columns: 4 },
  { slug: "stickers", icon: "/icons/stickers.svg", columns: 2, phoneColumns: 1 },
] as const satisfies {
  slug: string;
  icon: string;
  columns: number;
  phoneColumns?: number;
}[];

export type CategorySlug = (typeof categories)[number]["slug"];
