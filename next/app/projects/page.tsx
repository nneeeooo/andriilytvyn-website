import { PageShell } from "@/components/page-shell";
import { ProjectList } from "@/components/project-list";
import { sanityFetch } from "@/sanity/fetch";
import { projectsQuery } from "@/sanity/queries";

export default async function ProjectsPage() {
  const projects = await sanityFetch(projectsQuery);
  return (
    <PageShell active="projects">
      <ProjectList projects={projects} />
    </PageShell>
  );
}
