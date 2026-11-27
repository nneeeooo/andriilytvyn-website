import { ButtonLink } from "@/components/button-link";
import { PageShell } from "@/components/page-shell";
import { RemImage } from "@/components/rem-image";
import { ToolsPanel } from "@/components/tools-panel";

export default function Home() {
  return (
    <PageShell>
      <div className="flex items-start justify-between pt-[1.875rem]">
        <div className="flex w-[39.5rem] flex-col gap-16">
          <div className="flex flex-col gap-9">
            <div className="text-2xl leading-7 font-medium text-[#f8f8f8]">
              <p>
                Marketing Motion Designer specializing in performance video ads and high-converting
                static creatives for mobile subscription apps.
              </p>
              <p className="mt-7">Based in Lviv, Ukraine · Open to remote collaboration.</p>
            </div>
            <div className="flex items-stretch gap-6">
              <ButtonLink
                href="https://www.linkedin.com/in/andrii-lytvyn-profile/"
                icon="/icons/linkedin.svg"
                iconSize={28}
                variant="dark"
              >
                LinkedIn
              </ButtonLink>
              <ButtonLink href="/resume" icon="/icons/resume.svg" iconSize={30} variant="light">
                Resume
              </ButtonLink>
            </div>
          </div>
          <ToolsPanel />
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
