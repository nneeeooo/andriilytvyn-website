"use client";

import { useEffect } from "react";

/** Blocks dragging any image, in every browser (Firefox ignores `-webkit-user-drag` from globals.css). */
export function NoImageDrag() {
  useEffect(() => {
    const block = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement) e.preventDefault();
    };
    addEventListener("dragstart", block);
    return () => removeEventListener("dragstart", block);
  }, []);
  return null;
}
