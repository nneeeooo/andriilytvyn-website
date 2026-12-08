import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectList } from "@/components/project-list";
import { pageMetadata } from "@/i18n/seo";
import { sanityFetch } from "@/sanity/fetch";
import { projectsQuery } from "@/sanity/queries";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects">): Promise<Metadata> {
  const { locale } = await params;
  const [nav, meta] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "meta" }),
  ]);
  return pageMetadata({
    locale,
    path: "/projects",
    title: nav("projects"),
    description: meta("pages.projects"),
    siteName: meta("siteName"),
  });
}

export default async function ProjectsPage({ params }: PageProps<"/[locale]/projects">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const projects = await sanityFetch(projectsQuery, { locale });
  return (
    <>
      <h1 className="sr-only">{t("projects")}</h1>
      <ProjectList projects={projects} />
    </>
  );
}
