import { hoverLift } from "./hover";
import Link from "next/link";
import { RemImage } from "./rem-image";

export type NavSection = "portfolio" | "projects" | "blog";

const nav: { id: NavSection; label: string; icon: string; activeIcon?: string }[] = [
  {
    id: "portfolio",
    label: "Portfolio",
    icon: "/icons/portfolio.svg",
    activeIcon: "/icons/portfolio-active.svg",
  },
  {
    id: "projects",
    label: "Projects",
    icon: "/icons/projects.svg",
    activeIcon: "/icons/projects-active.svg",
  },
  { id: "blog", label: "Blog", icon: "/icons/blog.svg", activeIcon: "/icons/blog-active.svg" },
];

export function Header({ active }: { active?: NavSection }) {
  return (
    <header className="flex items-start justify-between pt-16 pb-15">
      <Link href="/" className={`flex ${hoverLift}`}>
        <RemImage src="/logo.svg" alt="Andrii Lytvyn" w={287} h={29} priority />
      </Link>
      <nav className="flex items-center gap-12">
        {nav.map((item) => {
          const isActive = item.id === active;
          return (
            <Link
              key={item.id}
              href={`/${item.id}`}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 text-2xl font-medium ${hoverLift} ${isActive ? "text-[#f8f8f8]" : "text-[#f8f8f8]/70"}`}
            >
              <RemImage src={(isActive && item.activeIcon) || item.icon} w={32} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
