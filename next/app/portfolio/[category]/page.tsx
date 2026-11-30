import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categories, PortfolioGrid, type CategorySlug } from "@/components/portfolio";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

// Filters live in the portfolio layout and stay mounted; only this URL-dependent grid waits on params.
export default function PortfolioCategoryPage({ params }: PageProps<"/portfolio/[category]">) {
  return (
    <Suspense>
      <CategoryGrid params={params} />
    </Suspense>
  );
}

async function CategoryGrid({ params }: Pick<PageProps<"/portfolio/[category]">, "params">) {
  const { category } = await params;
  if (!categories.some((c) => c.slug === category)) notFound();
  return <PortfolioGrid category={category as CategorySlug} />;
}
