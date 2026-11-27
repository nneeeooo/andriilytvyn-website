import { hoverGrow } from "./hover";
import { MaskIcon } from "./mask-icon";

/** Column of round action buttons just right of the content; stays in view while the page scrolls. */
export function SideActions({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-y-0 left-full ml-4">
      <div className="sticky top-1 flex flex-col gap-4">{children}</div>
    </div>
  );
}

type Props = {
  icon: string;
  label: string;
  /** Active = white button with dark icon. */
  active?: boolean;
  /** Flip the icon upside down (e.g. reversed sort). */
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
  return (
    <RoundButton
      icon="/icons/sort.svg"
      label={oldestFirst ? "Sorted oldest first" : "Sorted newest first"}
      active={oldestFirst}
      flip={oldestFirst}
      onClick={onToggle}
    />
  );
}

export function RoundButton({ icon, label, active = false, flip = false, onClick }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={onClick ? active : undefined}
      onClick={onClick}
      className={`flex cursor-pointer items-center justify-center rounded-[4rem] p-[1.0625rem] ${hoverGrow} ${active ? "bg-white text-[#192a58]" : "bg-[#1b2e60] text-white"}`}
    >
      <MaskIcon src={icon} size={24} className={flip ? "-scale-y-100" : ""} />
    </button>
  );
}
