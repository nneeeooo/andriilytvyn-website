import Image from "next/image";
import type { ProjectsQueryResult } from "@/sanity/types";
import { ButtonLink } from "./button-link";
import { ToolList } from "./tool-list";

const linkIcons = { Website: "/icons/website.svg", GitHub: "/icons/github.svg" };

type Project = ProjectsQueryResult[number];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-1.5 overflow-hidden rounded-3xl bg-[#192a58] md:flex-row md:rounded-2xl md:items-stretch md:gap-7">
      {project.cover ? (
        <Image
          src={project.cover}
          alt=""
          width={1200}
          height={900}
          sizes="(width < 48rem) 100vw, 30rem"
          className="aspect-358/201 w-full shrink-0 object-cover md:h-90 md:w-120"
        />
      ) : (
        <div className="aspect-358/201 w-full shrink-0 md:h-90 md:w-120" />
      )}
      <div className="flex flex-1 flex-col justify-center gap-4.5 px-6 pt-4.5 pb-5.25 md:gap-6 md:py-7.5 md:pr-8 md:pl-0">
        <div className="flex flex-col gap-3 text-2xl leading-[1.875rem] md:leading-7">
          <h2 className="font-semibold text-white">{project.title}</h2>
          {/* One text block (lines kept via pre-line) so line-clamp can end the 3rd line with "…";
              separate <p> blocks get cut without it. */}
          <p className="line-clamp-2 font-medium md:line-clamp-3 whitespace-pre-line text-white/50">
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
            className="max-md:w-full max-md:justify-center"
          >
            {project.link.label}
          </ButtonLink>
        )}
      </div>
    </article>
  );
}
