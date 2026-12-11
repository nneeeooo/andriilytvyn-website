/** Vimeo page or player URL -> player URL (keeps the unlisted `h` hash; `dnt=1` = no tracking cookies). */
export function vimeoSrc(url: string | null) {
  const m = url?.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([\da-f]+))?(?:.*[?&]h=([\da-f]+))?/);
  if (!m) return undefined;
  const h = m[2] ?? m[3];
  return `https://player.vimeo.com/video/${m[1]}?${h ? `h=${h}&` : ""}dnt=1&autopause=0&title=0&byline=0&portrait=0`;
}
