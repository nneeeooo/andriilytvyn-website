/** Portfolio categories, in tab order (the first is the /portfolio default); must match the `creo.category` options in the Sanity schema. */
export const categories = [
  { slug: "posters", label: "Posters", icon: "/icons/posters.svg", columns: 3 },
  { slug: "ai-video", label: "AI video", icon: "/icons/ai-video.svg", columns: 4 },
  { slug: "static-creo", label: "Static creo", icon: "/icons/static-creo.svg", columns: 4 },
  { slug: "ai-images", label: "AI images", icon: "/icons/ai-images.svg", columns: 4 },
  { slug: "stickers", label: "Stickers", icon: "/icons/stickers.svg", columns: 2, phoneColumns: 1 },
] as const satisfies {
  slug: string;
  label: string;
  icon: string;
  columns: number;
  phoneColumns?: number;
}[];

export type CategorySlug = (typeof categories)[number]["slug"];
