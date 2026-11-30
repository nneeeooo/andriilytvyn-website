import type { Metadata } from "next";

export const metadata: Metadata = { title: "Copyright Notice" };

const email = "lytvyn.andrii.contact@gmail.com";

export default function CopyrightPage() {
  return (
    <article className="flex max-w-220 flex-col gap-12 text-2xl leading-7 font-medium text-[#f8f8f8]/80">
      <h1 className="text-5xl leading-none font-semibold text-[#f8f8f8]">Copyright Notice</h1>
      <p>
        Some works shown on this website may include images found on the internet that belong to
        other companies or individuals. I do not claim ownership of or copyright in that content.
      </p>
      <p>
        If you are a rights holder and want something removed, email{" "}
        <a href={`mailto:${email}`} className="underline underline-offset-4 hover:text-[#f8f8f8]">
          {email}
        </a>{" "}
        and I will take it down.
      </p>
    </article>
  );
}
