import { BlogList } from "@/components/blog-list";
import { PageShell } from "@/components/page-shell";
import { posts } from "@/content/posts";

export default function BlogPage() {
  return (
    <PageShell active="blog">
      <BlogList posts={posts} />
    </PageShell>
  );
}
