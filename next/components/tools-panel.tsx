import type { ProfileQueryResult } from "@/sanity/types";
import { ToolList } from "./tool-list";

type ToolGroups = NonNullable<NonNullable<ProfileQueryResult>["toolGroups"]>;

export function ToolsPanel({ groups }: { groups: ToolGroups }) {
  return (
    <section className="flex flex-col gap-6 rounded-2xl bg-[#192a58] px-8 py-7">
      {groups.map((group) => (
        <div key={group._key} className="flex flex-col gap-4">
          <h2 className="text-2xl leading-6 font-medium text-white">{group.title}</h2>
          <ToolList tools={group.tools ?? []} />
        </div>
      ))}
    </section>
  );
}
