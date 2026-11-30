import Link from "next/link";
import { Suspense } from "react";
import { hoverLift } from "./hover";
import { MobileMenu } from "./mobile-menu";
import { ActiveNavLinks, NavLinks } from "./nav-links";
import { RemImage } from "./rem-image";

export function Header() {
  return (
    <MobileMenu>
      <header className="flex min-h-30 items-center justify-between px-9 pt-9 pb-12 md:min-h-0 md:items-start md:px-18 min-[900px]:max-wide:px-22 md:pt-16 md:pb-15">
        {/* Phone: MobileMenu draws the title (breadcrumb) instead. */}
        <Link href="/" className={`hidden md:flex ${hoverLift}`}>
          <RemImage src="/logo.svg" alt="Andrii Lytvyn" w={287} h={29} priority />
        </Link>
        {/* The active link depends on the URL, which isn't known while prerendering some routes. */}
        <div className="hidden md:block">
          <Suspense fallback={<NavLinks />}>
            <ActiveNavLinks />
          </Suspense>
        </div>
      </header>
    </MobileMenu>
  );
}
