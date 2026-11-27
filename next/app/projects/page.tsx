import { PageShell } from "@/components/page-shell";
import { ProjectList } from "@/components/project-list";
import { projects } from "@/content/projects";

export default function ProjectsPage() {
  return (
    <PageShell active="projects">
      <ProjectList projects={projects} />
    </PageShell>
  );
}
