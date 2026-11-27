/**
 * Rounded corners for a list's visible scroll window (under the header and at the window bottom).
 * Each corner repaints the page background (fixed to the viewport, like the real one) outside a
 * quarter circle, so items scrolling past the edge look clipped by a rounded container.
 * Use as first and last child of a `relative` list wrapper.
 * Top corners sit 0.25rem above the list, on the scroll area edge: PageShell reserves that space so
 * hover-lifted items (hoverLift) are not clipped.
 */

// Same look as PageShell: #223a77 with the star texture at 10% opacity.
export const pageBackground =
  "linear-gradient(rgb(34 58 119 / 0.9), rgb(34 58 119 / 0.9)), url(/images/stars.jpg) top left / 41.25rem 55rem fixed";

const corners = {
  top: [
    { pos: "-top-1 left-0", at: "100% 100%" },
    { pos: "-top-1 right-0", at: "0% 100%" },
  ],
  bottom: [
    { pos: "bottom-0 left-0", at: "100% 0%" },
    { pos: "bottom-0 right-0", at: "0% 0%" },
  ],
};

export function ScrollCorners({ edge, radius }: { edge: "top" | "bottom"; radius: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none sticky z-10 h-0 ${edge === "top" ? "top-1" : "bottom-0"}`}
    >
      {corners[edge].map(({ pos, at }) => (
        <span
          key={pos}
          className={`absolute ${pos}`}
          style={{
            width: radius,
            height: radius,
            background: pageBackground,
            mask: `radial-gradient(circle at ${at}, transparent ${radius}, black calc(${radius} + 0.5px))`,
          }}
        />
      ))}
    </div>
  );
}
