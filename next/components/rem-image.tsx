import Image from "next/image";

type Props = {
  src: string;
  /** Design size in px; rendered in rem so it follows the root font size. Icons/logos: served as is. */
  w: number;
  h?: number;
  /** Size in the phone design (px), when it isn't simply the desktop size scaled down. */
  mobile?: { w: number; h?: number };
  alt?: string;
  priority?: boolean;
  className?: string;
};

/** Phone root font is 2/3 of 16px, so a phone design px is 1.5/16 rem. */
const desktopRem = (px: number) => `${px / 16}rem`;
const mobileRem = (px: number) => `${(px * 1.5) / 16}rem`;

export function RemImage({ src, w, h = w, mobile, alt = "", priority, className = "" }: Props) {
  const style = {
    "--w": desktopRem(w),
    "--h": desktopRem(h),
    "--mw": mobileRem(mobile?.w ?? 0),
    "--mh": mobileRem(mobile?.h ?? mobile?.w ?? 0),
  } as React.CSSProperties;
  return (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      priority={priority}
      unoptimized
      className={`h-(--h) w-(--w) ${mobile ? "max-md:h-(--mh) max-md:w-(--mw)" : ""} ${className}`}
      style={style}
    />
  );
}
