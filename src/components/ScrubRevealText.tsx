"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface RevealWordProps {
  word: string;
  accent?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}

function RevealWord({ word, accent, progress, range }: RevealWordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const y = useTransform(progress, range, [7, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className={`mr-[0.24em] inline-block will-change-transform ${
        accent ? "text-teal-gradient" : "text-ink"
      }`}
    >
      {word}
    </motion.span>
  );
}

/**
 * Texte révélé mot par mot au scroll (même animation fluide que "Notre philosophie").
 */
export function ScrubRevealText({
  text,
  accentWords = [],
  className = "",
}: {
  text: string;
  accentWords?: string[];
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });

  const words = text.split(" ");
  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()));

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,;:!?«»"'()]/g, "").toLowerCase();
        const start = idx / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        return (
          <RevealWord
            key={`${word}-${idx}`}
            word={word}
            accent={accentSet.has(clean)}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
