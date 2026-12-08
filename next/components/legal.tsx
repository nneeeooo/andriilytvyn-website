export const email = "lytvyn.andrii.contact@gmail.com";

export const linkClass = "underline underline-offset-4 hover:text-[#f8f8f8]";

/** Rich-text values for messages that contain `<mail>{email}</mail>`. */
export const mailRich = {
  email,
  mail: (chunks: React.ReactNode) => (
    <a href={`mailto:${email}`} className={linkClass}>
      {chunks}
    </a>
  ),
};

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-3xl leading-none font-semibold text-[#f8f8f8]">{title}</h2>
      {children}
    </section>
  );
}
