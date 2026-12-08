import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { sanityFetch } from "@/sanity/fetch";
import { uiStringsQuery } from "@/sanity/queries";
import { routing } from "./routing";

type Messages = { [key: string]: string | Messages };

/** Set `a.b.c` = value inside a nested object. */
function setPath(target: Messages, path: string, value: string) {
  const keys = path.split(".");
  let node = target;
  for (const key of keys.slice(0, -1)) {
    const next = node[key];
    node = typeof next === "object" ? next : (node[key] = {});
  }
  node[keys.at(-1)!] = value;
}

function merge(base: Messages, extra: Messages): Messages {
  const out: Messages = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    const current = out[key];
    out[key] =
      typeof value === "object" && typeof current === "object" ? merge(current, value) : value;
  }
  return out;
}

/** UI strings: messages/<locale>.json is the fallback, the `uiStrings` doc in Sanity overrides it. */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const fallback = (await import(`../messages/${locale}.json`)).default as Messages;

  const doc = await sanityFetch(uiStringsQuery);
  const overrides: Messages = {};
  for (const item of doc?.strings ?? []) {
    const value = locale === "uk" ? item.uk : item.en;
    if (item.key && value) setPath(overrides, item.key, value);
  }
  return { locale, messages: merge(fallback, overrides) };
});
