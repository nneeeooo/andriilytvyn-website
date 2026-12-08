import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "uk"],
  defaultLocale: "en",
  // English lives at /, Ukrainian at /uk.
  localePrefix: "as-needed",
  // Never guess from Accept-Language or a cookie: Ukrainian only when the URL says /uk.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
