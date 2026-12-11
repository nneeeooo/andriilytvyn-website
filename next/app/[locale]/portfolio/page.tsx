import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { categories, PortfolioGrid } from "@/components/portfolio";
import { pageMetadata } from "@/i18n/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/portfolio">): Promise<Metadata> {
  const { locale } = await params;
  const [cat, meta] = await Promise.all([
    getTranslations({ locale, namespace: "categories" }),
    getTranslations({ locale, namespace: "meta" }),
  ]);
  const category = cat(categories[0].slug);
  return pageMetadata({
    locale,
    path: "/portfolio",
    // Keyword title ("Poster Design Portfolio"): what people search, so it ranks and gets clicked.
    title: meta(`categoryTitles.${categories[0].slug}`),
    description: meta("pages.portfolio", { category }),
    siteName: meta("siteName"),
  });
}

/** /portfolio shows the first category. */
export default async function PortfolioPage({ params }: PageProps<"/[locale]/portfolio">) {
  setRequestLocale((await params).locale);
  return <PortfolioGrid category={categories[0].slug} />;
}
