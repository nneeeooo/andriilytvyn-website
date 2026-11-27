"use client";

import { useState } from "react";
import type { Project } from "@/content/projects";
import { ProjectCard } from "./project-card";
import { RoundButton, SideActions, SortButton } from "./round-button";

/** `projects` come newest first. */
export function ProjectList({ projects }: { projects: Project[] }) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const sorted = oldestFirst ? projects.toReversed() : projects;

  return (
    <div className="relative">
      <ul className="flex flex-col gap-4">
        {sorted.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <SideActions>
        <RoundButton icon="/icons/search.svg" label="Search" />
        <RoundButton icon="/icons/filter.svg" label="Filter" />
        <SortButton oldestFirst={oldestFirst} onToggle={() => setOldestFirst((v) => !v)} />
      </SideActions>
    </div>
  );
}
