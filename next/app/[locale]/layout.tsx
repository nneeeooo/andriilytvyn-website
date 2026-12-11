import type { Metadata } from "next";
import { Dela_Gothic_One, Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { Analytics } from "@/components/analytics";
import { PageShell } from "@/components/page-shell";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/i18n/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

/** Logo face: phone header title and breadcrumb. */
const stretchPro = localFont({
  src: "../fonts/StretchPro.otf",
  variable: "--font-stretch-pro",
  // The generated size-adjusted fallback face covers Cyrillic too and would win over Dela Gothic.
  adjustFontFallback: false,
});

/** Stretch Pro has no Cyrillic: Ukrainian letters in the logo face fall back to this one. */
const delaGothic = Dela_Gothic_One({
  weight: "400",
  subsets: ["cyrillic"],
  variable: "--font-dela-gothic",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Site-wide defaults; every page sets its own title, description, canonical and Open Graph via pageMetadata(). */
export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteUrl),
    applicationName: t("siteName"),
    title: { default: t("title"), template: `%s | ${t("siteName")}` },
    description: t("description"),
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${stretchPro.variable} ${delaGothic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col select-none">
        <NextIntlClientProvider>
          {/* Before the page in the DOM: keyboard and screen-reader users reach the consent banner first. */}
          <Analytics />
          <PageShell>{children}</PageShell>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
