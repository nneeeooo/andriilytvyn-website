import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BlogList } from "@/components/blog-list";
import { pageMetadata } from "@/i18n/seo";
import { sanityFetch } from "@/sanity/fetch";
import { postsQuery } from "@/sanity/queries";

// Blog is hidden from the nav for now: keep it out of search until it has real posts.
export async function generateMetadata({ params }: PageProps<"/[locale]/blog">): Promise<Metadata> {
  const { locale } = await params;
  const [nav, meta] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "meta" }),
  ]);
  return pageMetadata({
    locale,
    path: "/blog",
    title: nav("blog"),
    description: meta("pages.blog"),
    siteName: meta("siteName"),
    noindex: true,
  });
}

export default async function BlogPage({ params }: PageProps<"/[locale]/blog">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const posts = await sanityFetch(postsQuery, { locale });
  return (
    <>
      <h1 className="sr-only">{t("blog")}</h1>
      <BlogList posts={posts} />
    </>
  );
}
