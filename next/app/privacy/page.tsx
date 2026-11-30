import type { Metadata } from "next";
import { panel } from "@/components/tools-panel";

export const metadata: Metadata = { title: "Privacy Policy" };

const email = "lytvyn.andrii.contact@gmail.com";

const link = "underline underline-offset-4 hover:text-[#f8f8f8]";

export default function PrivacyPolicyPage() {
  return (
    <article
      className={`select-text flex flex-col gap-10 ${panel} text-2xl leading-7 font-medium text-[#f8f8f8]/80`}
    >
      <header className="flex flex-col gap-4">
        <h1 className="text-5xl leading-none font-semibold text-[#f8f8f8]">Privacy Policy</h1>
        <p className="text-white/50">Effective date: November 30, 2026</p>
      </header>

      <Section title="1. Data controller">
        <p>
          This website is operated by Andrii Lytvyn (&ldquo;I&rdquo;, &ldquo;me&rdquo;), who is
          responsible for any personal data processed through it. Contact:{" "}
          <a href={`mailto:${email}`} className={link}>
            {email}
          </a>
          .
        </p>
      </Section>

      <Section title="2. Data collected">
        <p>
          The website does not require registration, contains no contact forms and does not use
          analytics or advertising cookies. I do not collect, sell or share personal data.
        </p>
      </Section>

      <Section title="3. Third-party services">
        <p>
          Videos are embedded from Vimeo and load only when you choose to play them, with
          Vimeo&apos;s &ldquo;do not track&rdquo; setting enabled. Vimeo&apos;s processing is
          governed by its{" "}
          <a href="https://vimeo.com/privacy" className={link}>
            privacy policy
          </a>
          . Images are delivered by Sanity&apos;s content delivery network. The hosting provider may
          process IP addresses in server logs for security and operational purposes.
        </p>
      </Section>

      <Section title="4. Your rights">
        <p>
          Subject to applicable law, including the GDPR, you may request access to, correction of or
          deletion of personal data concerning you, and you may lodge a complaint with a supervisory
          authority. Requests may be sent to the email address above.
        </p>
      </Section>

      <Section title="5. Changes">
        <p>
          This policy may be updated from time to time. The current version is always published on
          this page with its effective date.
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
