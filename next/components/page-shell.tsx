import { Footer } from "./footer";
import { Header } from "./header";

/**
 * Rendered once in the root layout, so the header stays mounted across navigations.
 * Starry background + fixed 1440px (90rem) column. Header stays on top; everything below it
 * (page content + footer) scrolls in one area, with the footer pushed to the bottom when content is short.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen overflow-x-clip">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[url(/images/stars.jpg)] bg-size-[41.25rem_55rem] bg-top-left opacity-10"
      />
      <div className="relative mx-auto flex h-screen min-h-[67.5rem] w-[90rem] shrink-0 flex-col">
        <div className="px-18">
          <Header />
        </div>
        {/* -mx-56 px-56: widen the clip box into the side margins so the portfolio tabs (left) and the
            round buttons (right, growing on hover) hanging outside the content are not clipped. */}
        <div className="-mx-56 min-h-0 flex-1 overflow-y-auto px-56 [scrollbar-width:none]">
          <div className="flex min-h-full flex-col px-18 pt-1">
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
