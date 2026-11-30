import type { Metadata } from "next";
import { panel } from "@/components/tools-panel";

export const metadata: Metadata = { title: "Copyright Notice" };

const email = "lytvyn.andrii.contact@gmail.com";

const link = "underline underline-offset-4 hover:text-[#f8f8f8]";

export default function CopyrightPage() {
  return (
    <article
      className={`select-text flex flex-col gap-10 ${panel} text-2xl leading-7 font-medium text-[#f8f8f8]/80`}
    >
      <h1 className="text-5xl leading-none font-semibold text-[#f8f8f8]">Copyright Notice</h1>

      <Section title="1. Ownership">
        <p>
          Unless stated otherwise, the content of this website is © 2026 Andrii Lytvyn. All rights
          reserved.
        </p>
      </Section>

      <Section title="2. Third-party content">
        <p>
          Some works shown here may include images or other material owned by third parties. No
          ownership of, or copyright in, such material is claimed, and its inclusion does not imply
          endorsement by or affiliation with its owners.
        </p>
      </Section>

      <Section title="3. Removal requests">
        <p>
          If you hold rights in material shown on this website and wish it removed, please email{" "}
          <a href={`mailto:${email}`} className={link}>
            {email}
          </a>{" "}
          identifying the material and your rights in it. Valid requests will be handled promptly.
        </p>
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-3xl leading-none font-semibold text-[#f8f8f8]">{title}</h2>
      {children}
    </section>
  );
}
