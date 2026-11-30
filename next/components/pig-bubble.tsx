"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Each must fit one line on a 360px phone (≤ 328px).
const phrases = [
  "Got a project? Say hi 👋",
  "Hiring? Email me 📬",
  "Next video? Let's talk 🎬",
  "Drop me a line 🐽",
  "Open to remote work 🌍",
  "Need motion design? Hi! 🙋",
  "Static or motion? Both 🎨",
  "Let's ship creatives 🚀",
  "Got a brief? Send it over 📝",
  "Your idea + my motion = 🔥",
  "Open for freelance 💼",
  "Let's brainstorm 🧠",
  "Ready when you are 🎯",
  "Looking for a designer? Found one 🔍",
  "Let's talk about your next launch 💬",
  "Need fresh creatives? Let's chat 🌱",
  "Want ads people actually watch? 👀",
  "Need ads that convert? Oink me 🐷",
  "Let's make something together ✨",
];

/**
 * Phone: the bottom pig's speech bubble, a link to the resume, with a random phrase (new one on each page).
 * Renders the first phrase on the server, then swaps after mount so hydration matches.
 */
export function PigBubble({ resume }: { resume: string }) {
  const pathname = usePathname();
  const [phrase, setPhrase] = useState(phrases[0]);

  useEffect(() => {
    // Random only after mount: the server must render a fixed phrase for hydration to match.
    // oxlint-disable-next-line react/set-state-in-effect
    setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
  }, [pathname]);

  return (
    <a
      href={resume}
      target="_blank"
      rel="noopener noreferrer"
      // Pill bubble with a rounded tail (rotated square) under its left part, toward the pig's head.
      className="relative rounded-full bg-[#f8f8f8] px-6 whitespace-nowrap py-3.75 text-2xl leading-[1.875rem] font-semibold text-[#192a58] transition-transform duration-200 hover:-translate-y-1 after:absolute after:-bottom-1.5 after:left-10 after:size-4.5 after:rotate-45 after:rounded-br-sm after:bg-[#f8f8f8] after:content-[''] mb-1.5"
    >
      {phrase}
    </a>
  );
}
