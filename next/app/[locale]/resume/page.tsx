import { pageMetadata } from "@/i18n/seo";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

// Placeholder page: keep it out of search until it has content.
export async function generateMetadata({
  params,
}: PageProps<"/[locale]/resume">): Promise<Metadata> {
  const { locale } = await params;
  const [t, meta] = await Promise.all([
    getTranslations({ locale, namespace: "resumePage" }),
    getTranslations({ locale, namespace: "meta" }),
  ]);
  return pageMetadata({
    locale,
    path: "/resume",
    title: t("title"),
    description: meta("pages.resume"),
    siteName: meta("siteName"),
    noindex: true,
  });
}

export default async function ResumePage({ params }: PageProps<"/[locale]/resume">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("resumePage");
  return (
    <main className="p-16">
      <h1 className="text-4xl font-semibold">{t("title")}</h1>
    </main>
  );
}
