import Image from "next/image";

type Props = {
  src: string;
  /** Design size in px; rendered in rem so it follows the root font size. Icons/logos: served as is. */
  w: number;
  h?: number;
  alt?: string;
  priority?: boolean;
  className?: string;
};

export function RemImage({ src, w, h = w, alt = "", priority, className }: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      priority={priority}
      unoptimized
      className={className}
      style={{ width: `${w / 16}rem`, height: `${h / 16}rem` }}
    />
  );
}
