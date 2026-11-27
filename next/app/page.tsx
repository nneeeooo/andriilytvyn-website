import { ButtonLink } from "@/components/button-link";
import { PageShell } from "@/components/page-shell";
import { RemImage } from "@/components/rem-image";
import { ToolsPanel } from "@/components/tools-panel";
import { sanityFetch } from "@/sanity/fetch";
import { profileQuery } from "@/sanity/queries";

export default async function Home() {
  const profile = await sanityFetch(profileQuery);

  return (
    <PageShell>
      <div className="flex items-start justify-between pt-[1.875rem]">
        <div className="flex w-[39.5rem] flex-col gap-16">
          <div className="flex flex-col gap-9">
            <div className="flex flex-col gap-7 text-2xl leading-7 font-medium text-[#f8f8f8]">
              {profile?.bio?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="flex items-stretch gap-6">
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
          </div>
          {profile?.toolGroups && <ToolsPanel groups={profile.toolGroups} />}
        </div>

        <RemImage
          src="/images/pig.png"
          w={583}
          h={754}
          priority
          className="-mr-18 opacity-60 mix-blend-luminosity"
        />
      </div>
    </PageShell>
  );
}
