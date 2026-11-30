import { hoverLift } from "./hover";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="-mx-9 flex flex-col-reverse items-center gap-2.25 bg-[#192a58]/50 px-12 py-9 text-2xl leading-[1.875rem] font-semibold text-white/30 md:mx-0 md:flex-row md:items-start md:justify-between md:bg-transparent md:px-0 md:py-14 md:leading-6">
      <p>Copyright © 2026 Andrii Lytvyn</p>
      <nav className="flex gap-3">
        <Link href="/copyright" className={`inline-block ${hoverLift}`}>
          Copyright notice
        </Link>
        <span aria-hidden>·</span>
        <Link href="/privacy" className={`inline-block ${hoverLift}`}>
          Privacy Policy
        </Link>
      </nav>
    </footer>
  );
}
