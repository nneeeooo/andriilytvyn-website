import Image from "next/image";
import { useTranslations } from "next-intl";
import type { ProjectsQueryResult } from "@/sanity/types";
import { ButtonLink } from "./button-link";
import { ToolList } from "./tool-list";

const linkIcons = { Website: "/icons/website.svg", GitHub: "/icons/github.svg" };

type Project = ProjectsQueryResult[number];

export function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations("project");
  return (
    <article className="flex flex-col gap-1.5 overflow-hidden rounded-3xl bg-[#192a58] sm:flex-row sm:items-stretch sm:gap-7 md:rounded-2xl">
      {/* Box sets the size (phone 358:201; 640–768px stretches to the text column; from md 480x360),
          the cover fills it, so covers of any aspect ratio keep cards the same shape. */}
      <div className="relative aspect-358/201 w-full shrink-0 sm:aspect-auto sm:w-2/5 md:h-90 md:w-120">
        {project.cover && (
          <Image
            src={project.cover}
            alt={project.title ?? ""}
            fill
            sizes="(width < 40rem) 100vw, (width < 48rem) 40vw, 30rem"
            className="object-cover"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col justify-center gap-4.5 px-6 pt-4.5 pb-5.25 sm:py-6 sm:pr-6 sm:pl-0 md:gap-6 md:py-7.5 md:pr-8">
        <div className="flex flex-col gap-3 text-2xl leading-[1.875rem] md:leading-7">
          <h2 className="line-clamp-1 font-semibold text-white select-text">{project.title}</h2>
          {/* One text block (lines kept via pre-line) so line-clamp can end the 3rd line with "…";
              separate <p> blocks get cut without it. */}
          <p className="line-clamp-3 font-medium whitespace-pre-line text-white/50 select-text">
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
            className="max-sm:w-full max-sm:justify-center"
            event="project_link_click"
            eventSource={project.title ?? undefined}
          >
            {t(project.link.label)}
          </ButtonLink>
        )}
      </div>
    </article>
  );
}
