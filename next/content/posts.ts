export type Post = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  cover: string;
};

// Placeholder posts from the Figma design, until Sanity is wired up.
export const posts: Post[] = [
  {
    slug: "seedance-prompting-guide-1",
    title: "Seedance 2.5 prompting guide for professional designers",
    date: "2026-11-23",
    cover: "/blog/cover-stars.jpg",
  },
  {
    slug: "seedance-prompting-guide-2",
    title: "Seedance 2.5 prompting guide for professional designers",
    date: "2026-11-23",
    cover: "/blog/cover-stars.jpg",
  },
  {
    slug: "seedance-prompting-guide-3",
    title: "Seedance 2.5 prompting guide for professional designers",
    date: "2026-11-23",
    cover: "/blog/cover-stars.jpg",
  },
];
