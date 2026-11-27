import { hoverLift } from "./hover";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { ButtonLink } from "./button-link";
import { ToolList } from "./tool-list";

const linkIcons = { Website: "/icons/website.svg", GitHub: "/icons/github.svg" };

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`flex items-stretch gap-7 overflow-hidden rounded-2xl bg-[#192a58] ${hoverLift}`}
    >
      <Image
        src={project.cover}
        alt=""
        width={2219}
        height={2371}
        sizes="30rem"
        className="h-[22.5rem] w-[30rem] shrink-0 object-cover"
      />
      <div className="flex flex-1 flex-col justify-center gap-6 py-[1.875rem] pr-8">
        <div className="flex flex-col gap-3 text-2xl leading-7">
          <h2 className="font-semibold text-white">{project.title}</h2>
          <div className="font-medium text-white/50">
            {project.description.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
        <ToolList ids={project.tools} />
        <ButtonLink
          href={project.link.href}
          icon={linkIcons[project.link.label]}
          iconSize={32}
          variant="card"
        >
          {project.link.label}
        </ButtonLink>
      </div>
    </article>
  );
}
