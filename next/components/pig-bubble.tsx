"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { usePathname } from "@/i18n/navigation";

/**
 * Phone: the bottom pig's speech bubble, a link to the resume, with a random phrase (new one on each page).
 * Renders the first phrase on the server, then swaps after mount so hydration matches.
 */
export function PigBubble({ resume }: { resume: string }) {
  const pathname = usePathname();
  // Each phrase must fit one line on a 360px phone (≤ 328px).
  const phrases = useTranslations("pig").raw("phrases") as string[];
  const [phrase, setPhrase] = useState(phrases[0]);

  useEffect(() => {
    // Random only after mount: the server must render a fixed phrase for hydration to match.
    // oxlint-disable-next-line react/set-state-in-effect
    setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
  }, [pathname, phrases]);

  return (
    <a
      href={resume}
      data-event="resume_click"
      data-event-source="pig"
      target="_blank"
      rel="noopener noreferrer"
      // Pill bubble with a rounded tail (rotated square) under its left part, toward the pig's head.
      className="relative rounded-full bg-[#f8f8f8] px-6 whitespace-nowrap py-3.75 text-2xl leading-[1.875rem] font-semibold text-[#192a58] transition-transform duration-200 hover:-translate-y-1 after:absolute after:-bottom-1.5 after:left-10 after:size-4.5 after:rotate-45 after:rounded-br-sm after:bg-[#f8f8f8] after:content-[''] mb-1.5"
    >
      {phrase}
    </a>
  );
}
