import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { MaskIcon } from "@/components/mask-icon";
import { Pig, pigs } from "@/components/pig";
import { ToolsPanel } from "@/components/tools-panel";
import { sanityFetch } from "@/sanity/fetch";
import { profileQuery } from "@/sanity/queries";

/** Phone only: section links as pig cards. */
const sections = [
  { href: "/portfolio", label: "Portfolio", icon: "/icons/portfolio.svg", pig: pigs.beret },
  { href: "/projects", label: "Projects", icon: "/icons/projects.svg", pig: pigs.laptop },
  // Blog hidden for now (also in nav-links.tsx); put back and use grid-cols-3 below:
  // { href: "/blog", label: "Blog", icon: "/icons/blog.svg", pig: pigs.glasses },
];

/**
 * Desktop pig 2x2 grid, placed as in Figma: box = the pigs' bounding box (587x646 design px),
 * each pig's left/top/width in % of it.
 */
const cluster = [
  { pig: pigs.scarf, left: 0, top: 0, width: 46.7 },
  { pig: pigs.glasses, left: 59.8, top: 0.6, width: 40.2 },
  { pig: pigs.laptop, left: 2.6, top: 55.7, width: 47 },
  { pig: pigs.beret, left: 60.3, top: 57.1, width: 38.2 },
];

export default async function Home() {
  const profile = await sanityFetch(profileQuery);

  return (
    <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-10 md:pt-[1.875rem]">
      <div className="flex flex-col gap-9 md:w-[39.5rem] md:shrink-0 md:gap-16">
        <div className="flex flex-col gap-6 md:gap-9">
          <div className="flex flex-col gap-7.5 select-text text-2xl leading-[1.875rem] font-medium text-[#f8f8f8] md:gap-7 md:leading-7">
            {profile?.bio?.map((paragraph) => (
              <p key={paragraph} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex items-stretch gap-4.5 *:flex-1 *:justify-center md:gap-6 md:*:flex-none">
            {profile?.linkedin && (
              <ButtonLink
                href={profile.linkedin}
                icon="/icons/linkedin.svg"
                iconSize={28}
                variant="dark"
              >
                LinkedIn
              </ButtonLink>
            )}
            <ButtonLink
              href={profile?.resumeUrl ?? "/resume"}
              icon="/icons/resume.svg"
              iconSize={30}
              variant="light"
            >
              Resume
            </ButtonLink>
          </div>

          <nav className="grid grid-cols-2 gap-3 md:hidden">
            {sections.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group flex h-56.25 flex-col items-center justify-end gap-6 rounded-xl bg-[#192a58] pb-6 text-[1.3125rem] leading-[1.6875rem] font-semibold text-[#f8f8f8] transition-colors duration-200 hover:bg-[#f8f8f8] hover:text-[#192a58]"
              >
                <Pig pig={s.pig} sizes="80px" colored className="relative h-29.25" />
                <span className="flex items-center gap-3">
                  <MaskIcon src={s.icon} size={21} />
                  {s.label}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        {profile?.toolGroups && <ToolsPanel groups={profile.toolGroups} />}
      </div>

      {/* Desktop: pig grid from Figma; reaches 45 design px into the column's right padding. */}
      <div className="hidden min-w-0 flex-1 justify-end md:-mr-[2.8125rem] md:flex">
        <div className="relative mt-[0.5625rem] aspect-587/646 w-full max-w-[36.6875rem]">
          {cluster.map(({ pig, left, top, width }) => (
            <Pig
              key={pig.src}
              pig={pig}
              sizes="18rem"
              priority
              className="group absolute"
              style={{ left: `${left}%`, top: `${top}%`, width: `${width}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
