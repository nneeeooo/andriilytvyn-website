import { hoverLift } from "./hover";
import Image from "next/image";
import { useFormatter } from "next-intl";
import type { PostsQueryResult } from "@/sanity/types";

type Post = PostsQueryResult[number];

export function PostCard({ post }: { post: Post }) {
  const format = useFormatter();
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-3xl sm:gap-7 sm:rounded-2xl bg-[#192a58] ${hoverLift}`}
    >
      {post.cover && (
        <Image
          src={post.cover}
          alt={post.title ?? ""}
          width={1200}
          height={900}
          sizes="29rem"
          className="aspect-358/201 w-full object-cover sm:aspect-4/3"
        />
      )}
      <div className="flex flex-col gap-3 px-6 py-4.5 sm:px-7.5 sm:pt-0 sm:pb-9">
        <h2 className="text-2xl leading-[1.875rem] font-semibold text-white select-text md:leading-7">
          {post.title}
        </h2>
        {post.publishedAt && (
          <time
            dateTime={post.publishedAt}
            className="select-text text-2xl leading-[1.875rem] font-medium text-white/50 md:leading-6"
          >
            {format.dateTime(new Date(post.publishedAt), {
              month: "short",
              day: "numeric",
              year: "numeric",
              timeZone: "UTC",
            })}
          </time>
        )}
      </div>
    </article>
  );
}
