import { Footer } from "./footer";
import { Header, type NavSection } from "./header";

/** Starry background + fixed 1440px (90rem) column with header on top and footer at the bottom. */
export function PageShell({
  active,
  children,
}: {
  active?: NavSection;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[url(/images/stars.jpg)] bg-size-[41.25rem_55rem] bg-top-left opacity-10"
      />
      <div className="relative mx-auto flex min-h-[67.5rem] w-[90rem] shrink-0 flex-col px-18">
        <Header active={active} />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
