"use client";

import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const WORDS: { text: string; accent?: boolean }[] = [
  { text: "Un" },
  { text: "sourire" },
  { text: "en" },
  { text: "santé" },
  { text: "commence" },
  { text: "par" },
  { text: "une" },
  { text: "écoute" },
  { text: "vraie,", accent: true },
  { text: "un" },
  { text: "soin" },
  { text: "doux", accent: true },
  { text: "et" },
  { text: "une" },
  { text: "confiance" },
  { text: "durable.", accent: true },
];

const TRUST_ITEMS = [
  "Stérilisation Classe B",
  "Anesthésie progressive douce",
  "Radiographie numérique",
  "Urgences dentaires 7j/7",
  "Devis transparent avant soin",
  "Aligneurs transparents",
  "Accueil enfants dès 3 ans",
  "Paiement Mobile Money",
  "Parking privé gratuit",
];

function ScrubWord({
  word,
  accent,
  progress,
  range,
}: {
  word: string;
  accent?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.25em] will-change-transform ${
        accent ? "text-teal-gradient" : "text-ink"
      }`}
    >
      {word}
    </motion.span>
  );
}

export function CareManifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.48"],
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b border-ink/[0.06] bg-canvas/45 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(46% 60% at 50% 50%, rgba(106,163,255,0.18) 0%, rgba(255,255,255,0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-ice px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-dark">
          <span className="h-1.5 w-1.5 rounded-full bg-teal pulse-teal" />
          Notre philosophie
        </span>

        <p className="mt-7 text-[clamp(1.75rem,4.4vw,3.3rem)] font-semibold leading-[1.18] tracking-[-0.035em] text-balance">
          {WORDS.map((w, i) => {
            const start = i / WORDS.length;
            const end = Math.min(1, start + 0.16);
            return (
              <ScrubWord
                key={`${w.text}-${i}`}
                word={w.text}
                accent={w.accent}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>
      </div>

      {/* Marquee infini à bords fondus (inspiration adamperlis.com) */}
      <div
        aria-hidden="true"
        className="relative mt-16 w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
        }}
      >
        <div className="clinic-marquee flex w-max items-center gap-3">
          {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-teal/15 bg-ice/80 px-4 py-2 font-mono text-[11.5px] uppercase tracking-[0.08em] text-teal-dark"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal-soft" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
