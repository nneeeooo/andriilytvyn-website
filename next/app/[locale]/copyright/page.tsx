import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalSection, mailRich } from "@/components/legal";
import { breadcrumbs, JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/i18n/seo";
import { panel } from "@/components/tools-panel";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/copyright">): Promise<Metadata> {
  const { locale } = await params;
  const [t, meta] = await Promise.all([
    getTranslations({ locale, namespace: "copyright" }),
    getTranslations({ locale, namespace: "meta" }),
  ]);
  return pageMetadata({
    locale,
    path: "/copyright",
    title: t("title"),
    description: meta("pages.copyright"),
    siteName: meta("siteName"),
  });
}

export default async function CopyrightPage({ params }: PageProps<"/[locale]/copyright">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("copyright");
  const nav = await getTranslations("nav");

  return (
    <article
      className={`select-text flex flex-col gap-10 ${panel} text-2xl leading-7 font-medium text-[#f8f8f8]/80`}
    >
      <JsonLd
        graph={[
          breadcrumbs(locale, [
            [nav("home"), "/"],
            [t("title"), "/copyright"],
          ]),
        ]}
      />
      <h1 className="text-5xl leading-none font-semibold text-[#f8f8f8]">{t("title")}</h1>
      <LegalSection title={t("s1Title")}>
        <p>{t("s1")}</p>
      </LegalSection>
      <LegalSection title={t("s2Title")}>
        <p>{t("s2")}</p>
      </LegalSection>
      <LegalSection title={t("s3Title")}>
        <p>{t.rich("s3", mailRich)}</p>
      </LegalSection>
    </article>
  );
}
