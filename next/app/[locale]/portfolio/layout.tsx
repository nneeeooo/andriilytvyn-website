import { getTranslations, setRequestLocale } from "next-intl/server";
import { PortfolioFrame } from "@/components/portfolio";

export default async function PortfolioLayout({
  children,
  params,
}: LayoutProps<"/[locale]/portfolio">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  return (
    <PortfolioFrame>
      <h1 className="sr-only">{t("portfolio")}</h1>
      {children}
    </PortfolioFrame>
  );
}
