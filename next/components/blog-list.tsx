"use client";

import { useState } from "react";
import type { PostsQueryResult } from "@/sanity/types";
import { PostCard } from "./post-card";
import { RoundButton, SideActions, SortButton } from "./round-button";
import { ScrollCorners } from "./scroll-corners";

/** `posts` come newest first. */
export function BlogList({ posts }: { posts: PostsQueryResult }) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const sorted = oldestFirst ? posts.toReversed() : posts;

  return (
    <div className="relative">
      <ScrollCorners edge="top" radius="1rem" />
      <ul className="grid grid-cols-3 gap-4">
        {sorted.map((post) => (
          <li key={post._id}>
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
