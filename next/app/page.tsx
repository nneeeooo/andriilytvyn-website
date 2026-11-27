import Image from "next/image";
import Link from "next/link";

const nav = [
  { href: "/portfolio", label: "Portfolio", icon: "/icons/portfolio.svg" },
  { href: "/projects", label: "Projects", icon: "/icons/projects.svg" },
  { href: "/blog", label: "Blog", icon: "/icons/blog.svg" },
];

type Tool = { name: string; src: string; w: number; h: number; tile?: boolean };

const toolGroups: { title: string; gap: string; tools: Tool[] }[] = [
  {
    title: "AI tools",
    gap: "gap-4",
    tools: [
      { name: "Antigravity", src: "/logos/antigravity.svg", w: 28, h: 28 },
      { name: "Claude", src: "/logos/claude.svg", w: 30, h: 30 },
      { name: "ChatGPT", src: "/logos/openai.svg", w: 32, h: 32 },
      { name: "ElevenLabs", src: "/logos/elevenlabs.svg", w: 24, h: 24 },
      { name: "Seedance", src: "/logos/bytedance.svg", w: 28, h: 28 },
      { name: "Kling", src: "/logos/kling.svg", w: 32, h: 32 },
      { name: "Nano Banana", src: "/logos/nanobanana.svg", w: 28, h: 28 },
    ],
  },
  {
    title: "Design",
    gap: "gap-6",
    tools: [
      { name: "After Effects", src: "/logos/after-effects.svg", w: 56, h: 56, tile: false },
      { name: "Premiere Pro", src: "/logos/premiere-pro.svg", w: 56, h: 56, tile: false },
      { name: "Figma", src: "/logos/figma.svg", w: 28, h: 28 },
    ],
  },
  {
    title: "Coding",
    gap: "gap-4",
    tools: [
      { name: "Go", src: "/logos/go.svg", w: 38, h: 38 },
      { name: "TypeScript", src: "/logos/typescript.svg", w: 30, h: 30 },
      { name: "React", src: "/logos/react.svg", w: 31, h: 28 },
      { name: "Vue", src: "/logos/vue.svg", w: 28, h: 28 },
      { name: "PostgreSQL", src: "/logos/postgresql.svg", w: 36, h: 36 },
      { name: "Linux", src: "/logos/linux.svg", w: 32, h: 32 },
    ],
  },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[url(/images/stars.jpg)] bg-size-[660px_880px] bg-top-left opacity-10"
      />
      <div className="relative mx-auto flex min-h-[1080px] [zoom:0.9] w-[1440px] shrink-0 flex-col px-[72px]">
        <header className="flex items-start justify-between py-16">
          <Link href="/" className="flex">
            <Image src="/logo.svg" alt="Andrii Lytvyn" width={287} height={29} priority />
          </Link>
          <nav className="flex items-center gap-12">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 text-2xl font-medium text-[#f8f8f8]/70"
              >
                <Image src={item.icon} alt="" width={32} height={32} />
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

        <main className="flex flex-1 flex-col justify-center pt-[30px]">
          <div className="flex items-start justify-between">
            <div className="flex w-[632px] flex-col gap-16">
              <div className="flex flex-col gap-9">
                <div className="text-2xl leading-7 font-medium text-[#f8f8f8]">
                  <p>
                    Marketing Motion Designer specializing in performance video ads and
                    high-converting static creatives for mobile subscription apps.
                  </p>
                  <p className="mt-7">Based in Lviv, Ukraine · Open to remote collaboration.</p>
                </div>
                <div className="flex items-stretch gap-6">
                  <a
                    href="https://www.linkedin.com/in/andrii-lytvyn-profile/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl bg-[#192a58] px-6 pt-3.5 pb-4 text-2xl leading-6 font-semibold text-[#f8f8f8]"
                  >
                    <Image src="/icons/linkedin.svg" alt="" width={28} height={28} />
                    LinkedIn
                  </a>
                  <Link
                    href="/resume"
                    className="flex items-center gap-4 rounded-2xl bg-[#f8f8f8] px-6 pt-3.5 pb-4 text-2xl leading-6 font-semibold text-[#213973]"
                  >
                    <Image src="/icons/resume.svg" alt="" width={30} height={30} />
                    Resume
                  </Link>
                </div>
              </div>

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
                          <Image src={tool.src} alt={tool.name} width={tool.w} height={tool.h} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            </div>

            <Image
              src="/images/pig.png"
              alt=""
              width={583}
              height={754}
              priority
              className="-mr-[72px] opacity-60 mix-blend-luminosity"
            />
          </div>
        </main>

        <footer className="flex items-start justify-between py-14 text-2xl leading-6 font-semibold text-white/30">
          <p>Copyright © 2026 Andrii Lytvyn</p>
          <div className="flex items-center gap-2">
            <Link href="/terms">Terms of service</Link>
            <span>·</span>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
