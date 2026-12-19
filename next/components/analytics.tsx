"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { hoverLift } from "./hover";

/** GA4 measurement ID. Unset (dev, previews): no Google tag, no banner, no footer button. */
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const storageKey = "analytics-consent";
const changeEvent = "analytics-consent:change";

type Choice = "granted" | "denied";

/** Google tag command queue. gtag.js only reads `arguments` objects; plain arrays are ignored. */
function gtag(..._args: unknown[]) {
  // oxlint-disable-next-line prefer-rest-params -- gtag.js needs the Arguments object.
  (window.dataLayer ??= []).push(arguments);
}

/** Visitor's choice for this page load; null = not asked yet (or reset via "Cookie settings"). */
let choice: Choice | null = null;
/** True once the visitor reopened the banner via "Cookie settings": then it shows on every page, privacy included. */
let reopened = false;

// Runs once in the browser, before any render: the consent defaults must precede gtag.js and its `config` call.
if (gaId && typeof window !== "undefined") {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "granted" || stored === "denied") choice = stored;
  } catch {
    // Storage blocked: ask again on every page load.
  }
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: choice === "granted" ? "granted" : "denied",
  });
  // Capture phase: runs before the link navigates away.
  document.addEventListener("click", onLinkClick, true);
}

/**
 * Sends a GA4 event, only once the visitor has allowed analytics. Params need a matching custom dimension in
 * GA (Admin > Custom definitions) to show up in reports: `source`, `content_type`, `creo_title`.
 */
export function track(name: string, params?: Record<string, string | undefined>) {
  if (choice === "granted") gtag("event", name, params);
}

/**
 * Links with `data-event` (plus every mailto: link, as `contact_click`) send that event on click, with
 * `data-event-source` as `source`. A data attribute works in Server Components, where onClick can't.
 */
function onLinkClick(e: MouseEvent) {
  const link = e.target instanceof Element ? e.target.closest("a") : null;
  if (!link) return;
  const name = link.dataset.event ?? (link.protocol === "mailto:" ? "contact_click" : undefined);
  if (name) track(name, { link_url: link.href, source: link.dataset.eventSource });
}

function setChoice(next: Choice | null) {
  choice = next;
  try {
    if (next) localStorage.setItem(storageKey, next);
    else localStorage.removeItem(storageKey);
  } catch {
    // Storage blocked: the choice lasts until reload.
  }
  window.dispatchEvent(new Event(changeEvent));
}

function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  return () => window.removeEventListener(changeEvent, onChange);
}

/**
 * undefined on the server and during hydration, so the first client render matches the HTML. "reopened" = not
 * chosen yet, asked for via "Cookie settings" (a change React must see even though `choice` stays null).
 */
function useChoice() {
  return useSyncExternalStore(
    subscribe,
    () => (choice === null && reopened ? "reopened" : choice),
    () => undefined,
  );
}

/** Withdrawn consent: drop the GA cookies (`_ga`, `_ga_<id>`), host-only and on the site domain. */
function clearGaCookies() {
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    document.cookie = `${name}=; max-age=0; path=/`;
    document.cookie = `${name}=; max-age=0; path=/; domain=${location.hostname}`;
  }
}

/**
 * GA4 with Consent Mode v2, basic mode: gtag.js loads only after the visitor allows analytics.
 * Rendered once in the root layout. The choice lives in localStorage; the footer button asks again.
 */
export function Analytics() {
  return gaId ? <ConsentBanner gaId={gaId} /> : null;
}

function ConsentBanner({ gaId }: { gaId: string }) {
  const t = useTranslations("consent");
  const current = useChoice();
  const pathname = usePathname();
  // The privacy policy the banner links to stays free of the banner, unless the visitor asked for it there.
  const ask = current === "reopened" || (current === null && pathname !== "/privacy");

  function decide(next: Choice) {
    gtag("consent", "update", { analytics_storage: next });
    // Official GA opt-out flag: stops a tag that already loaded on this page from sending hits.
    (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = next === "denied";
    if (next === "denied") clearGaCookies();
    setChoice(next);
  }

  // Same size and shape for both; Allow solid blue, Decline a light blue tint. Decline stays a clear button with
  // readable text (80% blue on the tint, above 4.5:1 contrast), never a faint link.
  const button = `rounded-xl px-5.25 py-3 text-2xl leading-6 font-semibold md:rounded-2xl md:px-6 ${hoverLift}`;

  return (
    <>
      {current === "granted" && <GoogleAnalytics gaId={gaId} />}
      {ask && (
        // Blue dim over the page until the visitor chooses. Visual only (pointer-events-none): the page, including
        // the privacy policy the banner links to, stays readable and scrollable.
        <div aria-hidden className="pointer-events-none fixed inset-0 z-60 bg-[#0e1730]/70" />
      )}
      {ask && (
        // Full-width white bar pinned to the bottom; content aligned to the 90rem page column.
        <section
          aria-label={t("title")}
          className="fixed inset-x-0 bottom-0 z-70 bg-[#f8f8f8] shadow-[0_-0.5rem_2rem_rgb(0_0_0/0.4)]"
        >
          <div className="mx-auto flex max-w-[90rem] flex-col gap-5 px-9 py-6 md:flex-row md:items-center md:px-18 md:py-7">
            <p className="flex-1 text-2xl leading-7 font-medium text-[#0e1730]">
              {t.rich("text", {
                link: (chunks) => (
                  <Link
                    href="/privacy"
                    className="text-[#213973] underline underline-offset-4 hover:text-[#192a58]"
                  >
                    {chunks}
                  </Link>
                ),
              })}
            </p>
            {/* Phone: one full-width button per row. */}
            <div className="flex shrink-0 flex-col gap-3 md:flex-row">
              <button
                type="button"
                className={`${button} bg-[#192a58]/10 text-[#192a58]/80`}
                onClick={() => decide("denied")}
              >
                {t("decline")}
              </button>
              <button
                type="button"
                className={`${button} bg-[#192a58] text-[#f8f8f8]`}
                onClick={() => decide("granted")}
              >
                {t("accept")}
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/** Footer button that resets the choice and shows the banner again, so consent can be withdrawn as easily as given. */
export function CookieSettings({ className }: { className?: string }) {
  const t = useTranslations("consent");
  if (!gaId) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        reopened = true;
        setChoice(null);
      }}
    >
      {t("settings")}
    </button>
  );
}
