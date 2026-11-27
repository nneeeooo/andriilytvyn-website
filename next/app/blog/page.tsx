import { BlogList } from "@/components/blog-list";
import { sanityFetch } from "@/sanity/fetch";
import { postsQuery } from "@/sanity/queries";

export default async function BlogPage() {
  const posts = await sanityFetch(postsQuery);
  return <BlogList posts={posts} />;
}
