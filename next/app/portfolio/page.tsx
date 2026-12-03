import { categories, PortfolioGrid } from "@/components/portfolio";

/** /portfolio shows the first category. */
export default function PortfolioPage() {
  return <PortfolioGrid category={categories[0].slug} />;
}
