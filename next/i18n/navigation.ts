import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Locale-aware Link / usePathname / useRouter. usePathname returns the path without the locale prefix. */
export const { Link, usePathname, useRouter, redirect } = createNavigation(routing);
