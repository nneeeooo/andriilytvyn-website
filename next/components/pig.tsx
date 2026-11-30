import Image from "next/image";

/** Sticker pig art (trimmed PNGs, size in px). */
export const pigs = {
  hair: { src: "/images/pigs/hair.png", w: 305, h: 334 },
  scarf: { src: "/images/pigs/scarf.png", w: 350, h: 414 },
  glasses: { src: "/images/pigs/glasses.png", w: 337, h: 424 },
  laptop: { src: "/images/pigs/laptop.png", w: 390, h: 393 },
  beret: { src: "/images/pigs/beret.png", w: 340, h: 421 },
};

type PigArt = (typeof pigs)[keyof typeof pigs];

/**
 * Pig tinted to the page blue (80% luminosity blend, as in Figma); full color on hover of the
 * nearest `group`. A colored copy on top fades in, since blend modes can't animate.
 * Size it with width or height in `className`; the other side follows the art's aspect ratio.
 * `colored`: always full color, no tint.
 * `className` must position it (relative or absolute): the images inside fill it.
 */
export function Pig({
  pig,
  sizes,
  priority,
  className = "relative",
  style,
  colored = false,
}: {
  pig: PigArt;
  sizes: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  colored?: boolean;
}) {
  const image = (extra: string) => (
    <Image
      src={pig.src}
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      unoptimized
      className={extra}
    />
  );
  return (
    <div className={className} style={{ aspectRatio: `${pig.w} / ${pig.h}`, ...style }}>
      {colored ? (
        image("")
      ) : (
        <>
          {image("opacity-80 mix-blend-luminosity")}
          {image("opacity-0 transition-opacity duration-300 group-hover:opacity-100")}
        </>
      )}
    </div>
  );
}
