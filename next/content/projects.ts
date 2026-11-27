import type { ToolId } from "@/components/tool-list";

export type Project = {
  slug: string;
  title: string;
  description: string[];
  cover: string;
  tools: ToolId[];
  link: { label: "Website" | "GitHub"; href: string };
};

// Newest first. Copy and covers are from the Figma design, until Sanity is wired up.
export const projects: Project[] = [
  {
    slug: "word-spaghetti",
    title: "word-spaghetti",
    description: [
      "A Microsoft Word add-in for preparing documents for DTP and translation. It cleans up text after PDF-to-Word conversion and OCR, fixes tables, checks and replaces fonts, highlights layout ...",
    ],
    cover: "/blog/cover-stars.jpg",
    tools: ["word", "csharp", "vue", "postgresql"],
    link: { label: "Website", href: "https://github.com/nneeeooo/Spaghetti-Word" },
  },
  {
    slug: "nneeeooo-website",
    title: "nneeeooo-website",
    description: [
      "Performance video creatives for subscription mobile apps at Leaply",
      "B.S. in Computer Science & Artificial Intelligence (Lviv Polytechnic National University)",
    ],
    cover: "/blog/cover-stars.jpg",
    tools: ["react", "typescript", "nextjs"],
    link: { label: "GitHub", href: "https://github.com/nneeeooo/nneeeooo-website" },
  },
];

// TEMP: clones to test scrolling.
projects.push(
  ...Array.from({ length: 4 }, (_, i) => ({
    ...projects[i % 2],
    slug: `${projects[i % 2].slug}-clone-${i + 1}`,
  })),
);
