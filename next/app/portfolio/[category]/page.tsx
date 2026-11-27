import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageShell } from "@/components/page-shell";
import { categories, Portfolio, type CategorySlug } from "@/components/portfolio";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

// Header/footer stay in the shared App Shell; only the URL-dependent part waits on params.
export default function PortfolioCategoryPage({ params }: PageProps<"/portfolio/[category]">) {
  return (
    <PageShell active="portfolio">
      <Suspense>
        <CategoryContent params={params} />
      </Suspense>
    </PageShell>
  );
}

async function CategoryContent({ params }: Pick<PageProps<"/portfolio/[category]">, "params">) {
  const { category } = await params;
  if (!categories.some((c) => c.slug === category)) notFound();
  return <Portfolio category={category as CategorySlug} />;
}
