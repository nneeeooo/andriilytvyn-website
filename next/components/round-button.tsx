import { useTranslations } from "next-intl";
import { hoverGrow } from "./hover";
import { MaskIcon } from "./mask-icon";

/**
 * Round action buttons. From 900px: a column just right of the content, in the page padding (place inside a sticky
 * toolbar so it stays in view). Phone: a row at the start of that toolbar.
 */
export function SideActions({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex shrink-0 gap-3 min-[900px]:absolute min-[900px]:top-0 min-[900px]:left-full min-[900px]:ml-4 min-[900px]:flex-col min-[900px]:gap-4">
      {children}
    </div>
  );
}

type Props = {
  icon: string;
  label: string;
  /** Active = white button with dark icon. */
  active?: boolean;
  /** Flip the icon upside down (e.g. reversed sort). */
  className?: string;
  flip?: boolean;
  onClick?: () => void;
};

/** Sort-order toggle: dark = newest first (default), white + flipped icon = oldest first. */
export function SortButton({
  oldestFirst,
  onToggle,
}: {
  oldestFirst: boolean;
  onToggle: () => void;
}) {
  const t = useTranslations("list");
  return (
    <RoundButton
      icon="/icons/sort.svg"
      label={oldestFirst ? t("sortedOldest") : t("sortedNewest")}
      active={oldestFirst}
      flip={oldestFirst}
      // New order starts at the top: scroll the page area (PageShell) back up.
      onClick={() => {
        onToggle();
        document.getElementById("page-scroll")?.scrollTo({ top: 0, behavior: "smooth" });
      }}
    />
  );
}

export function RoundButton({
  icon,
  label,
  active = false,
  flip = false,
  className = "",
  onClick,
}: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={onClick ? active : undefined}
      onClick={onClick}
      className={`${className} flex cursor-pointer items-center justify-center rounded-[4rem] p-3.75 md:p-[1.0625rem] ${hoverGrow} ${active ? "bg-white text-[#192a58]" : "bg-[#1b2e60] text-white"}`}
    >
      <MaskIcon src={icon} size={24} className={flip ? "-scale-y-100" : ""} />
    </button>
  );
}
