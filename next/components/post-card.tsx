import { hoverLift } from "./hover";
import Image from "next/image";
import type { PostsQueryResult } from "@/sanity/types";
import { RemImage } from "./rem-image";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

type Post = PostsQueryResult[number];

export function PostCard({ post }: { post: Post }) {
  return (
    <article
      className={`flex flex-col gap-7 overflow-hidden rounded-2xl bg-[#192a58] ${hoverLift}`}
    >
      {post.cover && (
        <Image
          src={post.cover}
          alt=""
          width={1200}
          height={900}
          sizes="29rem"
          className="aspect-4/3 w-full object-cover"
        />
      )}
      <div className="flex flex-col gap-5 px-[1.875rem] pb-7">
        <h2 className="text-2xl leading-7 font-semibold text-white">{post.title}</h2>
        <p className="flex items-center gap-1 text-2xl leading-6 font-medium text-white/50">
          <RemImage src="/icons/calendar.svg" w={32} />
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
          )}
        </p>
      </div>
    </article>
  );
}
