import type { ProfileQueryResult } from "@/sanity/types";
import { RemImage } from "./rem-image";

export type ToolData = NonNullable<
  NonNullable<NonNullable<ProfileQueryResult>["toolGroups"]>[number]["tools"]
>[number];

/** Tool/tech logos. Sizes are design px; `tile: false` = logo already has its own tile. */
export function ToolList({ tools }: { tools: ToolData[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-3 md:gap-4">
      {tools.map((tool) =>
        tool.logo ? (
          <li
            key={tool._id}
            className={`group relative ${
              tool.tile === false
                ? "flex"
                : "flex size-15.75 md:size-14 items-center justify-center rounded-xl bg-[#0a0a18]"
            }`}
          >
            <RemImage
              src={tool.logo}
              alt={tool.name ?? ""}
              w={tool.width ?? 28}
              h={tool.height ?? tool.width ?? 28}
            />
            {tool.name && (
              // Visual tooltip only; the logo's alt text already names the tool.
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-full z-20 ml-3 -translate-x-1.5 -translate-y-1/2 scale-90 rounded-xl bg-[#f8f8f8] px-4 pt-2 pb-2.5 text-xl leading-6 font-medium whitespace-nowrap text-[#192a58] opacity-0 [transition:opacity_100ms,translate_200ms_ease-out,scale_200ms_ease-out] origin-left group-hover:translate-x-0 group-hover:scale-100 group-hover:opacity-100 after:absolute after:top-1/2 after:right-full after:-translate-y-1/2 after:border-[0.375rem] after:border-transparent after:border-r-[#f8f8f8] after:content-['']"
              >
                {tool.name}
              </span>
            )}
          </li>
        ) : null,
      )}
    </ul>
  );
}
