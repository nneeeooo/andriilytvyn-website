import { RemImage } from "./rem-image";

type Tool = { name: string; src: string; w: number; h?: number; tile?: boolean };

/** Tool/tech logos with their design sizes (px). `tile: false` = logo already has its own tile. */
export const tools = {
  antigravity: { name: "Antigravity", src: "/logos/antigravity.svg", w: 28 },
  claude: { name: "Claude", src: "/logos/claude.svg", w: 30 },
  chatgpt: { name: "ChatGPT", src: "/logos/openai.svg", w: 32 },
  elevenlabs: { name: "ElevenLabs", src: "/logos/elevenlabs.svg", w: 24 },
  seedance: { name: "Seedance", src: "/logos/bytedance.svg", w: 28 },
  kling: { name: "Kling", src: "/logos/kling.svg", w: 32 },
  nanobanana: { name: "Nano Banana", src: "/logos/nanobanana.svg", w: 28 },
  aftereffects: { name: "After Effects", src: "/logos/after-effects.svg", w: 56, tile: false },
  premiere: { name: "Premiere Pro", src: "/logos/premiere-pro.svg", w: 56, tile: false },
  figma: { name: "Figma", src: "/logos/figma.svg", w: 28 },
  go: { name: "Go", src: "/logos/go.svg", w: 38 },
  typescript: { name: "TypeScript", src: "/logos/typescript.svg", w: 30 },
  react: { name: "React", src: "/logos/react.svg", w: 31, h: 28 },
  vue: { name: "Vue", src: "/logos/vue.svg", w: 28 },
  postgresql: { name: "PostgreSQL", src: "/logos/postgresql.svg", w: 36 },
  linux: { name: "Linux", src: "/logos/linux.svg", w: 32 },
  word: { name: "Microsoft Word", src: "/logos/word.svg", w: 27, h: 28 },
  csharp: { name: "C#", src: "/logos/csharp.svg", w: 28, h: 32 },
  nextjs: { name: "Next.js", src: "/logos/nextjs.svg", w: 32 },
} satisfies Record<string, Tool>;

export type ToolId = keyof typeof tools;

export function ToolList({ ids }: { ids: readonly ToolId[] }) {
  return (
    <ul className="flex items-center gap-4">
      {ids.map((id) => {
        const tool: Tool = tools[id];
        return (
          <li
            key={id}
            title={tool.name}
            className={
              tool.tile === false
                ? "flex"
                : "flex size-14 items-center justify-center rounded-xl bg-[#0a0a18]"
            }
          >
            <RemImage src={tool.src} alt={tool.name} w={tool.w} h={tool.h} />
          </li>
        );
      })}
    </ul>
  );
}
