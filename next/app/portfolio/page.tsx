import { PageShell } from "@/components/page-shell";
import { Portfolio } from "@/components/portfolio";

export default function PortfolioPage() {
  return (
    <PageShell active="portfolio">
      <Portfolio category="ai-video" />
    </PageShell>
  );
}
