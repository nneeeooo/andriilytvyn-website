"use client";

import type { ProjectsQueryResult } from "@/sanity/types";
import { ProjectCard } from "./project-card";
import { SearchableList } from "./searchable-list";

/** `projects` come newest first. */
export function ProjectList({ projects }: { projects: ProjectsQueryResult }) {
  return (
    <SearchableList
      key="projects"
      items={projects}
      matches={(project, q) =>
        [
          project.title,
          ...(project.description ?? []),
          ...(project.tools ?? []).map((t) => t.name),
        ].some((text) => text?.toLowerCase().includes(q))
      }
    >
      {(visible) => (
        <ul className="flex flex-col gap-6 md:gap-4">
          {visible.map((project) => (
            <li key={project._id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </SearchableList>
  );
}
