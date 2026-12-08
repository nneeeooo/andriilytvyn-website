import { Footer } from "./footer";
import { Suspense } from "react";
import { Header } from "./header";
import { NoImageDrag } from "./no-image-drag";
import { ScrollReset } from "./scroll-reset";
import { Pig, pigs } from "./pig";
import { PigBubble } from "./pig-bubble";
import { getLocale } from "next-intl/server";
import { sanityFetch } from "@/sanity/fetch";
import { profileQuery } from "@/sanity/queries";

/**
 * Rendered once in the root layout, so the header stays mounted across navigations.
 * Starry background + a column up to 1440px (90rem) wide. Header stays on top; everything below it
 * (page content + footer) scrolls in one area, with the footer pushed to the bottom when content is short.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh overflow-x-clip">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[url(/images/stars.jpg)] bg-size-[41.25rem_55rem] bg-top-left opacity-10"
      />
      <div className="relative mx-auto flex h-dvh w-full max-w-[90rem] flex-col md:min-h-[67.5rem]">
        <Header />
        {/* Scroll area spans the whole window (negative margin + matching padding) so the portfolio tabs (left), the
            round buttons (right) and the full-width footer band are not clipped. */}
        <div
          id="page-scroll"
          className="mx-[calc(50%-50vw)] min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-[calc(50vw-50%)]"
        >
          {/* 900px–wide: 5.5rem side padding fits the round side buttons (1rem gap + 3.625rem + hover grow). */}
          <div className="flex min-h-full flex-col px-9 pt-1 md:px-18 min-[900px]:max-wide:px-22">
            <main className="flex flex-1 flex-col">{children}</main>
            {/* Every page: the hair pig peeks out from behind the footer (phone centered, desktop right). */}
            <div className="flex flex-col items-center gap-4.5 overflow-hidden pt-16 md:items-end md:pr-8">
              {/* Cached Sanity query, but under cacheComponents it must not block the shell. */}
              <Suspense fallback={<PigBubble resume="/resume" />}>
                <PigContact />
              </Suspense>
              <Pig pig={pigs.hair} sizes="200px" className="group relative -mb-23.5 w-73.5" />
            </div>
            <Footer />
          </div>
        </div>
      </div>
      {/* usePathname needs Suspense on routes prerendered without the URL. */}
      <Suspense>
        <ScrollReset />
      </Suspense>
      <NoImageDrag />
    </div>
  );
}

/** Pig speech bubble linking to the resume from the profile (cached query). */
async function PigContact() {
  const locale = await getLocale();
  const profile = await sanityFetch(profileQuery, { locale });
  return <PigBubble resume={profile?.resumeUrl ?? "/resume"} />;
}
