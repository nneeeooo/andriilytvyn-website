import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { categories, PortfolioGrid, type CategorySlug } from "@/components/portfolio";
import { pageMetadata } from "@/i18n/seo";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => categories.map((c) => ({ locale, category: c.slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/portfolio/[category]">): Promise<Metadata> {
  const { locale, category } = await params;
  if (!categories.some((c) => c.slug === category)) notFound();
  const [nav, cat, meta] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "categories" }),
    getTranslations({ locale, namespace: "meta" }),
  ]);
  const label = cat(category as CategorySlug);
  return pageMetadata({
    locale,
    path: `/portfolio/${category}`,
    // The first category is the same page as /portfolio: that URL is the canonical one.
    canonicalPath: category === categories[0].slug ? "/portfolio" : undefined,
    title: `${label} — ${nav("portfolio")}`,
    description: meta("pages.portfolio", { category: label }),
    siteName: meta("siteName"),
  });
}

// Filters live in the portfolio layout and stay mounted; only this URL-dependent grid waits on params.
export default function PortfolioCategoryPage({
  params,
}: PageProps<"/[locale]/portfolio/[category]">) {
  return (
    <Suspense>
      <CategoryGrid params={params} />
    </Suspense>
  );
}

async function CategoryGrid({
  params,
}: Pick<PageProps<"/[locale]/portfolio/[category]">, "params">) {
  const { locale, category } = await params;
  setRequestLocale(locale);
  if (!categories.some((c) => c.slug === category)) notFound();
  return <PortfolioGrid category={category as CategorySlug} />;
}
