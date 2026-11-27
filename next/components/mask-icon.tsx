/** Single-color SVG drawn as a mask, so it takes the current text color (for active/inactive states). */
export function MaskIcon({
  src,
  size,
  className = "",
}: {
  src: string;
  size: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`shrink-0 bg-current ${className}`}
      style={{
        width: `${size / 16}rem`,
        height: `${size / 16}rem`,
        mask: `url(${src}) center / contain no-repeat`,
      }}
    />
  );
}
