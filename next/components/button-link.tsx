import Link from "next/link";
import { RemImage } from "./rem-image";

const variants = {
  dark: "bg-[#192a58] text-[#f8f8f8]",
  light: "bg-[#f8f8f8] text-[#213973]",
};

type Props = {
  href: string;
  icon: string;
  iconSize: number;
  variant: keyof typeof variants;
  children: React.ReactNode;
};

export function ButtonLink({ href, icon, iconSize, variant, children }: Props) {
  const className = `flex items-center gap-4 rounded-2xl px-6 pt-3.5 pb-4 text-2xl leading-6 font-semibold ${variants[variant]}`;
  const content = (
    <>
      <RemImage src={icon} w={iconSize} />
      {children}
    </>
  );

  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
