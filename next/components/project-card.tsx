import Image from "next/image";
import type { ProjectsQueryResult } from "@/sanity/types";
import { ButtonLink } from "./button-link";
import { ToolList } from "./tool-list";

const linkIcons = { Website: "/icons/website.svg", GitHub: "/icons/github.svg" };

type Project = ProjectsQueryResult[number];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex items-stretch gap-7 overflow-hidden rounded-2xl bg-[#192a58]">
      {project.cover ? (
        <Image
          src={project.cover}
          alt=""
          width={1200}
          height={900}
          sizes="30rem"
          className="h-90 w-120 shrink-0 object-cover"
        />
      ) : (
        <div className="h-90 w-120 shrink-0" />
      )}
      <div className="flex flex-1 flex-col justify-center gap-6 py-7.5 pr-8">
        <div className="flex flex-col gap-3 text-2xl leading-7">
          <h2 className="font-semibold text-white">{project.title}</h2>
          {/* One text block (lines kept via pre-line) so line-clamp can end the 3rd line with "…";
              separate <p> blocks get cut without it. */}
          <p className="line-clamp-3 font-medium whitespace-pre-line text-white/50">
            {project.description?.join("\n")}
          </p>
        </div>
        <ToolList tools={project.tools ?? []} />
        {project.link?.url && project.link.label && (
          <ButtonLink
            href={project.link.url}
            icon={linkIcons[project.link.label]}
            iconSize={32}
            variant="card"
          >
            {project.link.label}
          </ButtonLink>
        )}
      </div>
    </article>
  );
}
