import { BlogList } from "@/components/blog-list";
import { PageShell } from "@/components/page-shell";
import { sanityFetch } from "@/sanity/fetch";
import { postsQuery } from "@/sanity/queries";

export default async function BlogPage() {
  const posts = await sanityFetch(postsQuery);
  return (
    <PageShell active="blog">
      <BlogList posts={posts} />
    </PageShell>
  );
}
