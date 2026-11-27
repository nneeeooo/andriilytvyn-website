import { ToolList, type ToolId } from "./tool-list";

const toolGroups: { title: string; gap: string; tools: ToolId[] }[] = [
  {
    title: "AI tools",
    gap: "gap-4",
    tools: ["antigravity", "claude", "chatgpt", "elevenlabs", "seedance", "kling", "nanobanana"],
  },
  { title: "Design", gap: "gap-6", tools: ["aftereffects", "premiere", "figma"] },
  {
    title: "Coding",
    gap: "gap-4",
    tools: ["go", "typescript", "react", "vue", "postgresql", "linux"],
  },
];

export function ToolsPanel() {
  return (
    <section className="flex flex-col gap-6 rounded-2xl bg-[#192a58] px-8 py-7">
      {toolGroups.map((group) => (
        <div key={group.title} className={`flex flex-col ${group.gap}`}>
          <h2 className="text-2xl leading-6 font-medium text-white">{group.title}</h2>
          <ToolList ids={group.tools} />
        </div>
      ))}
    </section>
  );
}
