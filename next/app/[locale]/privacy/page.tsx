import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LegalSection, linkClass, mailRich } from "@/components/legal";
import { breadcrumbs, JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/i18n/seo";
import { panel } from "@/components/tools-panel";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  const [t, meta] = await Promise.all([
    getTranslations({ locale, namespace: "privacy" }),
    getTranslations({ locale, namespace: "meta" }),
  ]);
  return pageMetadata({
    locale,
    path: "/privacy",
    title: t("title"),
    description: meta("pages.privacy"),
    siteName: meta("siteName"),
  });
}

export default async function PrivacyPolicyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const nav = await getTranslations("nav");

  return (
    <article
      className={`select-text flex flex-col gap-10 ${panel} text-2xl leading-7 font-medium text-[#f8f8f8]/80`}
    >
      <JsonLd
        graph={[
          breadcrumbs(locale, [
            [nav("home"), "/"],
            [t("title"), "/privacy"],
          ]),
        ]}
      />
      <header className="flex flex-col gap-4">
        <h1 className="text-5xl leading-none font-semibold text-[#f8f8f8]">{t("title")}</h1>
        <p className="text-white/50">{t("effective")}</p>
      </header>
      <LegalSection title={t("s1Title")}>
        <p>{t.rich("s1", mailRich)}</p>
      </LegalSection>
      <LegalSection title={t("s2Title")}>
        <p>{t("s2")}</p>
      </LegalSection>
      <LegalSection title={t("s3Title")}>
        <p>
          {t.rich("s3", {
            vimeo: (chunks) => (
              <a href="https://vimeo.com/privacy" className={linkClass}>
                {chunks}
              </a>
            ),
          })}
        </p>
        <p>
          {t.rich("s3Analytics", {
            google: (chunks) => (
              <a href="https://policies.google.com/privacy" className={linkClass}>
                {chunks}
              </a>
            ),
          })}
        </p>
      </LegalSection>
      <LegalSection title={t("s4Title")}>
        <p>{t("s4")}</p>
      </LegalSection>
      <LegalSection title={t("s5Title")}>
        <p>{t("s5")}</p>
      </LegalSection>
    </article>
  );
}
