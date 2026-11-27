"use client";

import { useState } from "react";
import type { Post } from "@/content/posts";
import { PostCard } from "./post-card";
import { RoundButton, SideActions, SortButton } from "./round-button";
import { ScrollCorners } from "./scroll-corners";

export function BlogList({ posts }: { posts: Post[] }) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const sorted = posts.toSorted((a, b) =>
    oldestFirst ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date),
  );

  return (
    <div className="relative">
      <ScrollCorners edge="top" radius="1rem" />
      <ul className="grid grid-cols-3 gap-4">
        {sorted.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
      <ScrollCorners edge="bottom" radius="1rem" />

      <SideActions>
        <RoundButton icon="/icons/search.svg" label="Search" />
        <RoundButton icon="/icons/filter.svg" label="Filter" />
        <SortButton oldestFirst={oldestFirst} onToggle={() => setOldestFirst((v) => !v)} />
      </SideActions>
    </div>
  );
}
