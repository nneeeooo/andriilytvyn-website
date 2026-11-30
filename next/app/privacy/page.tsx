import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

const email = "lytvyn.andrii.contact@gmail.com";

const link = "underline underline-offset-4 hover:text-[#f8f8f8]";

export default function PrivacyPolicyPage() {
  return (
    <article className="flex max-w-220 flex-col gap-12 text-2xl leading-7 font-medium text-[#f8f8f8]/80">
      <header className="flex flex-col gap-4">
        <h1 className="text-5xl leading-none font-semibold text-[#f8f8f8]">Privacy Policy</h1>
        <p className="text-white/50">Last updated: November 28, 2026</p>
      </header>

      <p>
        This is the personal website of Andrii Lytvyn.
        <br />
        Questions:{" "}
        <a href={`mailto:${email}`} className={link}>
          {email}
        </a>
        .
      </p>

      <Section title="What is collected">
        <ul className="flex list-disc flex-col gap-4 pl-7 marker:text-[#f8f8f8]/50">
          <li>
            <b className="font-semibold text-[#f8f8f8]">Videos.</b> Videos are hosted on Vimeo and
            load only when you click play, with Vimeo&apos;s &ldquo;do not track&rdquo; mode on. See{" "}
            <a href="https://vimeo.com/privacy" className={link}>
              Vimeo&apos;s privacy policy
            </a>
            .
          </li>
          <li>
            <b className="font-semibold text-[#f8f8f8]">Hosting.</b> The site host may process your
            IP address in server logs for security. Images are served from Sanity&apos;s CDN.
          </li>
        </ul>
      </Section>

      <Section title="What is not collected">
        <p>No accounts, no forms, no tracking cookies. Personal data is never sold or shared.</p>
      </Section>

      <Section title="Your rights">
        <p>
          If you are in the EU or UK, you can ask to access or delete data about you.
          <br />
          Email{" "}
          <a href={`mailto:${email}`} className={link}>
            {email}
          </a>
          .
        </p>
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-3xl leading-none font-semibold text-[#f8f8f8]">{title}</h2>
      {children}
    </section>
  );
}
