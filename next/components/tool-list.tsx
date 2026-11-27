import type { ProfileQueryResult } from "@/sanity/types";
import { RemImage } from "./rem-image";

export type ToolData = NonNullable<
  NonNullable<NonNullable<ProfileQueryResult>["toolGroups"]>[number]["tools"]
>[number];

/** Tool/tech logos. Sizes are design px; `tile: false` = logo already has its own tile. */
export function ToolList({ tools }: { tools: ToolData[] }) {
  return (
    <ul className="flex items-center gap-4">
      {tools.map((tool) =>
        tool.logo ? (
          <li
            key={tool._id}
            title={tool.name ?? undefined}
            className={
              tool.tile === false
                ? "flex"
                : "flex size-14 items-center justify-center rounded-xl bg-[#0a0a18]"
            }
          >
            <RemImage
              src={tool.logo}
              alt={tool.name ?? ""}
              w={tool.width ?? 28}
              h={tool.height ?? tool.width ?? 28}
            />
          </li>
        ) : null,
      )}
    </ul>
  );
}
