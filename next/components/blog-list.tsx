"use client";

import type { PostsQueryResult } from "@/sanity/types";
import { PostCard } from "./post-card";
import { SearchableList } from "./searchable-list";

/** `posts` come newest first. */
export function BlogList({ posts }: { posts: PostsQueryResult }) {
  return (
    <SearchableList
      key="blog"
      items={posts}
      matches={(post, q) => !!post.title?.toLowerCase().includes(q)}
    >
      {(visible) => (
        <ul className="grid grid-cols-3 gap-4">
          {visible.map((post) => (
            <li key={post._id}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </SearchableList>
  );
}
