"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RemImage } from "./rem-image";

const nav = [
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
  // Blog hidden for now; put this back to show it in the header and phone menu:
  // { id: "blog", label: "Blog", icon: "/icons/blog.svg", activeIcon: "/icons/blog-active.svg" },
];

type Props = { active?: string; vertical?: boolean };

/** Nav with the current section (first URL segment) highlighted. */
export function ActiveNavLinks({ vertical }: Omit<Props, "active">) {
  const section = usePathname().split("/")[1];
  return <NavLinks active={section} vertical={vertical} />;
}

/** Header nav; `vertical` = the phone menu list. */
export function NavLinks({ active, vertical = false }: Props) {
  // Vertical (phone menu): the menu has no padding of its own; each link carries it (24px sides, 10px
  // top + bottom = the 20px row spacing), so the tap target reaches the menu edge and the next row.
  return (
    <nav className={vertical ? "flex flex-col items-start" : "flex items-center gap-12"}>
      {nav.map((item) => {
        const isActive = item.id === active;
        return (
          <Link
            key={item.id}
            href={`/${item.id}`}
            aria-current={isActive ? "page" : undefined}
            // Same lift as hoverLift, plus a color transition for the hover brighten.
            className={`group flex items-center gap-3 text-2xl font-medium ${vertical ? "px-9 py-3.75" : ""} transition-[color,translate] duration-200 hover:-translate-y-1 ${isActive ? "text-[#f8f8f8]" : "text-[#f8f8f8]/70 hover:text-[#f8f8f8]"}`}
          >
            {/* Dimmed and bright icons stacked; they crossfade on hover and when the link becomes active. */}
            <span className="relative flex">
              <RemImage
                src={item.icon}
                w={vertical ? 24 : 32}
                className={`transition-opacity duration-200 ${isActive ? "opacity-0" : "group-hover:opacity-0"}`}
              />
              <RemImage
                src={item.activeIcon}
                w={vertical ? 24 : 32}
                className={`absolute inset-0 transition-opacity duration-200 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
              />
            </span>
            <span
              className={
                isActive
                  ? "underline decoration-wavy decoration-1 underline-offset-[0.35em]"
                  : undefined
              }
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
