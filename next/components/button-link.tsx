import { hoverLift } from "./hover";
import { Link } from "@/i18n/navigation";
import { RemImage } from "./rem-image";

// Phone (Figma, px): dark/light 36 high, padding 9/14, gap 8, 14/18 text; card padding 8/12, gap 6, 16/20 text.
const variants = {
  dark: "gap-3 md:gap-4 bg-[#192a58] text-[#f8f8f8] max-md:px-5.25 max-md:py-[0.84375rem] max-md:text-[1.3125rem] max-md:leading-[1.6875rem]",
  light:
    "gap-3 md:gap-4 bg-[#f8f8f8] text-[#213973] max-md:px-5.25 max-md:py-[0.84375rem] max-md:text-[1.3125rem] max-md:leading-[1.6875rem]",
  card: "gap-2.25 md:gap-2.5 bg-[#f8f8f8] text-[#0e1730] max-md:px-4.5 max-md:py-3 max-md:leading-[1.875rem]",
};

type Props = {
  className?: string;
  href: string;
  icon: string;
  iconSize: number;
  variant: keyof typeof variants;
  children: React.ReactNode;
  /** GA event sent on click (see components/analytics.tsx), with `eventSource` as its `source` param. */
  event?: string;
  eventSource?: string;
};

export function ButtonLink({
  href,
  icon,
  iconSize,
  variant,
  className: extra = "",
  children,
  event,
  eventSource,
}: Props) {
  const tracking = { "data-event": event, "data-event-source": eventSource };
  const className = `${extra} flex w-fit items-center rounded-xl md:rounded-2xl md:px-6 md:pt-3.5 md:pb-4 text-2xl md:leading-6 font-semibold ${hoverLift} ${variants[variant]}`;
  const content = (
    <>
      <RemImage src={icon} w={iconSize} mobile={{ w: 16 }} />
      {children}
    </>
  );

  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...tracking}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className} {...tracking}>
      {content}
    </Link>
  );
}
