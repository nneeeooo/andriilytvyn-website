import { ProjectList } from "@/components/project-list";
import { sanityFetch } from "@/sanity/fetch";
import { projectsQuery } from "@/sanity/queries";

export default async function ProjectsPage() {
  const projects = await sanityFetch(projectsQuery);
  return <ProjectList projects={projects} />;
}
