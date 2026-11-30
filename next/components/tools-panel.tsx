import type { ProfileQueryResult } from "@/sanity/types";
import { ToolList } from "./tool-list";

type ToolGroups = NonNullable<NonNullable<ProfileQueryResult>["toolGroups"]>;

export function ToolsPanel({ groups }: { groups: ToolGroups }) {
  return (
    <section className="flex flex-col gap-6 rounded-3xl bg-[#192a58] px-6.75 py-6 md:rounded-2xl md:px-8 md:py-7">
      {groups.map((group) => (
        <div key={group._key} className="flex flex-col gap-3.75 md:gap-4">
          <h2 className="text-2xl leading-[1.875rem] font-medium text-white md:leading-6">
            {group.title}
          </h2>
          <ToolList tools={group.tools ?? []} />
        </div>
      ))}
    </section>
  );
}
