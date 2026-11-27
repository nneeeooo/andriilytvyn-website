import { RemImage } from "./rem-image";

type Tool = { name: string; src: string; w: number; h?: number; tile?: boolean };

const toolGroups: { title: string; gap: string; tools: Tool[] }[] = [
  {
    title: "AI tools",
    gap: "gap-4",
    tools: [
      { name: "Antigravity", src: "/logos/antigravity.svg", w: 28 },
      { name: "Claude", src: "/logos/claude.svg", w: 30 },
      { name: "ChatGPT", src: "/logos/openai.svg", w: 32 },
      { name: "ElevenLabs", src: "/logos/elevenlabs.svg", w: 24 },
      { name: "Seedance", src: "/logos/bytedance.svg", w: 28 },
      { name: "Kling", src: "/logos/kling.svg", w: 32 },
      { name: "Nano Banana", src: "/logos/nanobanana.svg", w: 28 },
    ],
  },
  {
    title: "Design",
    gap: "gap-6",
    tools: [
      { name: "After Effects", src: "/logos/after-effects.svg", w: 56, tile: false },
      { name: "Premiere Pro", src: "/logos/premiere-pro.svg", w: 56, tile: false },
      { name: "Figma", src: "/logos/figma.svg", w: 28 },
    ],
  },
  {
    title: "Coding",
    gap: "gap-4",
    tools: [
      { name: "Go", src: "/logos/go.svg", w: 38 },
      { name: "TypeScript", src: "/logos/typescript.svg", w: 30 },
      { name: "React", src: "/logos/react.svg", w: 31, h: 28 },
      { name: "Vue", src: "/logos/vue.svg", w: 28 },
      { name: "PostgreSQL", src: "/logos/postgresql.svg", w: 36 },
      { name: "Linux", src: "/logos/linux.svg", w: 32 },
    ],
  },
];

export function ToolsPanel() {
  return (
    <section className="flex flex-col gap-6 rounded-2xl bg-[#192a58] px-8 py-7">
      {toolGroups.map((group) => (
        <div key={group.title} className={`flex flex-col ${group.gap}`}>
          <h2 className="text-2xl leading-6 font-medium text-white">{group.title}</h2>
          <ul className="flex items-center gap-4">
            {group.tools.map((tool) => (
              <li
                key={tool.name}
                title={tool.name}
                className={
                  tool.tile === false
                    ? "flex"
                    : "flex size-14 items-center justify-center rounded-xl bg-[#0a0a18]"
                }
              >
                <RemImage src={tool.src} alt={tool.name} w={tool.w} h={tool.h} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
