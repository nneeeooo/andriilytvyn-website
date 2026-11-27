import Link from "next/link";
import { RemImage } from "./rem-image";

const nav = [
  { href: "/portfolio", label: "Portfolio", icon: "/icons/portfolio.svg" },
  { href: "/projects", label: "Projects", icon: "/icons/projects.svg" },
  { href: "/blog", label: "Blog", icon: "/icons/blog.svg" },
];

export function Header() {
  return (
    <header className="flex items-start justify-between py-16">
      <Link href="/" className="flex">
        <RemImage src="/logo.svg" alt="Andrii Lytvyn" w={287} h={29} priority />
      </Link>
      <nav className="flex items-center gap-12">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 text-2xl font-medium text-[#f8f8f8]/70"
          >
            <RemImage src={item.icon} w={32} />
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
