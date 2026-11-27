import { hoverLift } from "./hover";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="flex items-start justify-between py-14 text-2xl leading-6 font-semibold text-white/30">
      <p>Copyright © 2026 Andrii Lytvyn</p>
      <Link href="/privacy" className={`inline-block ${hoverLift}`}>
        Privacy Policy
      </Link>
    </footer>
  );
}
