import Link from "next/link";
import { Suspense } from "react";
import { hoverLift } from "./hover";
import { ActiveNavLinks, NavLinks } from "./nav-links";
import { RemImage } from "./rem-image";

export function Header() {
  return (
    <header className="flex items-start justify-between pt-16 pb-15">
      <Link href="/" className={`flex ${hoverLift}`}>
        <RemImage src="/logo.svg" alt="Andrii Lytvyn" w={287} h={29} priority />
      </Link>
      {/* The active link depends on the URL, which isn't known while prerendering some routes. */}
      <Suspense fallback={<NavLinks />}>
        <ActiveNavLinks />
      </Suspense>
    </header>
  );
}
