import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { breadcrumbs, collectionPage, JsonLd, personId } from "@/components/json-ld";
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
  const t = await getTranslations();
  const projects = await sanityFetch(projectsQuery, { locale });
  const graph = [
    collectionPage({
      locale,
      path: "/projects",
      name: t("nav.projects"),
      description: t("meta.pages.projects"),
      items: projects.map((p) => ({
        "@type": "CreativeWork",
        name: p.title,
        description: p.description?.join(" "),
        image: p.cover ?? undefined,
        url: p.link?.url ?? undefined,
        dateCreated: p.publishedAt ?? undefined,
        keywords: p.tools?.map((tool) => tool.name).join(", "),
        creator: { "@id": personId },
      })),
    }),
    breadcrumbs(locale, [
      [t("nav.home"), "/"],
      [t("nav.projects"), "/projects"],
    ]),
  ];
  return (
    <>
      <JsonLd graph={graph} />
      <h1 className="sr-only">{t("nav.projects")}</h1>
      <ProjectList projects={projects} />
    </>
  );
}
