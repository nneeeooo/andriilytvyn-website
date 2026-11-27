"use client";

import { useState } from "react";
import type { ProjectsQueryResult } from "@/sanity/types";
import { ProjectCard } from "./project-card";
import { RoundButton, SideActions, SortButton } from "./round-button";
import { ScrollCorners } from "./scroll-corners";

/** `projects` come newest first. */
export function ProjectList({ projects }: { projects: ProjectsQueryResult }) {
  const [oldestFirst, setOldestFirst] = useState(false);
  const sorted = oldestFirst ? projects.toReversed() : projects;

  return (
    <div className="relative">
      <ScrollCorners edge="top" radius="1rem" />
      <ul className="flex flex-col gap-4">
        {sorted.map((project) => (
          <li key={project._id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <ScrollCorners edge="bottom" radius="1rem" />

      <SideActions>
        <RoundButton icon="/icons/search.svg" label="Search" />
        <RoundButton icon="/icons/filter.svg" label="Filter" />
        <SortButton oldestFirst={oldestFirst} onToggle={() => setOldestFirst((v) => !v)} />
      </SideActions>
    </div>
  );
}
