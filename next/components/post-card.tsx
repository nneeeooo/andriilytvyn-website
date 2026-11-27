import { hoverLift } from "./hover";
import Image from "next/image";
import type { Post } from "@/content/posts";
import { RemImage } from "./rem-image";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function PostCard({ post }: { post: Post }) {
  return (
    <article
      className={`flex flex-col gap-7 overflow-hidden rounded-2xl bg-[#192a58] ${hoverLift}`}
    >
      <Image
        src={post.cover}
        alt=""
        width={2219}
        height={2371}
        sizes="29rem"
        className="aspect-4/3 w-full object-cover"
      />
      <div className="flex flex-col gap-5 px-[1.875rem] pb-7">
        <h2 className="text-2xl leading-7 font-semibold text-white">{post.title}</h2>
        <p className="flex items-center gap-1 text-2xl leading-6 font-medium text-white/50">
          <RemImage src="/icons/calendar.svg" w={32} />
          <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
        </p>
      </div>
    </article>
  );
}
