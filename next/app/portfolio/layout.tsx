import { PortfolioFrame } from "@/components/portfolio";

export default function PortfolioLayout({ children }: LayoutProps<"/portfolio">) {
  return <PortfolioFrame>{children}</PortfolioFrame>;
}
