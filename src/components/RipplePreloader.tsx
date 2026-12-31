"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const INTRO_RINGS = [
  { size: "180px", delay: 0.05, border: "border-teal/40" },
  { size: "310px", delay: 0.16, border: "border-teal-soft/50" },
  { size: "460px", delay: 0.28, border: "border-white/80" },
  { size: "640px", delay: 0.4, border: "border-teal/25" },
];

/**
 * Animation d'entrée signature inspirée de Ripple-Effect.mp4 :
 * logo Azur Dentaire centré + ondes optiques concentriques translucides
 * qui se déploient en révélant le site en douceur.
 * Jouée une seule fois par session et ignorée sous `prefers-reduced-motion`.
 */
export function RipplePreloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    try {
      if (window.sessionStorage.getItem("azur_intro_seen") === "1") return;
      window.sessionStorage.setItem("azur_intro_seen", "1");
    } catch {
      // Ignore storage errors (private mode)
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ripple-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#eef3fb] via-[#ffffff] to-[#dfe8f6]"
        >
          {/* Halo cobalt central doux */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 0.9, scale: 1.35 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(106,163,255,0.42) 0%, rgba(21,96,212,0.14) 55%, rgba(255,255,255,0) 75%)",
            }}
          />

          {/* Ondes concentriques optiques façon Ripple-Effect.mp4 */}
          {INTRO_RINGS.map((ring, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.25, rotate: idx % 2 === 0 ? -12 : 12 }}
              animate={{ opacity: [0, 0.9, 0], scale: [0.25, 1, 1.55], rotate: 0 }}
              transition={{
                duration: 1.3,
                delay: ring.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                width: ring.size,
                height: ring.size,
                backdropFilter: idx % 2 === 0 ? "blur(3px)" : "contrast(1.04)",
              }}
              className={`pointer-events-none absolute rounded-full border ${ring.border} shadow-[inset_0_0_28px_rgba(106,163,255,0.28),0_0_28px_rgba(21,96,212,0.18)]`}
            />
          ))}

          {/* Badge logo + AZUR.DENTAIRE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-teal text-white shadow-[0_20px_50px_-14px_rgba(21,96,212,0.68),inset_0_1px_1px_rgba(255,255,255,0.45)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-10 w-10"
              >
                <path
                  d="M7.5 4.5C4.8 4.5 3.5 6.8 3.5 9.6c0 3.3 1.4 5.9 2.2 9.1.5 1.9 2.3 2.1 3 .2l1.6-4.1c.5-1.2 1.8-1.2 2.3 0l1.6 4.1c.7 1.9 2.5 1.7 3-.2.8-3.2 2.2-5.8 2.2-9.1 0-2.8-1.3-5.1-4-5.1-1.7 0-2.8.8-3.9 1.6-1.1-.8-2.2-1.6-4-1.6Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <p className="text-lg font-bold tracking-[0.14em] text-ink">
              AZUR<span className="text-teal">.</span>DENTAIRE
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
