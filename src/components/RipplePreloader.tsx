"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const INTRO_RINGS = [
  { size: "170px", delay: 0.04, border: "border-teal/40" },
  { size: "290px", delay: 0.14, border: "border-teal-soft/50" },
  { size: "430px", delay: 0.24, border: "border-white/80" },
  { size: "590px", delay: 0.34, border: "border-teal/20" },
];

type Phase = "idle" | "ripple" | "fly" | "done";

/**
 * Animation d'entrée fluide (60fps) :
 * 1) Ondes optiques concentriques autour du logo centré (Ripple-Effect.mp4)
 * 2) Vol fluide du logo directement vers son emplacement `#header-brand-mark`
 *    dans la pilule d'en-tête pendant que le voile se dissout.
 */
export function RipplePreloader() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [target, setTarget] = useState({ x: 0, y: 0, scale: 0.42 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    try {
      if (window.sessionStorage.getItem("azur_intro_seen") === "1") return;
      window.sessionStorage.setItem("azur_intro_seen", "1");
    } catch {
      // ignore storage errors
    }

    setPhase("ripple");

    const flyTimer = window.setTimeout(() => {
      const el = document.getElementById("header-brand-mark");
      if (el) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        setTarget({
          x: cx - window.innerWidth / 2,
          y: cy - window.innerHeight / 2,
          scale: rect.width / 76,
        });
      }
      setPhase("fly");
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1780);

    return () => {
      window.clearTimeout(flyTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const active = phase === "ripple" || phase === "fly";

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="ripple-intro-shell"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
        >
          {/* Fond platine-blanc qui se dissout dès que le logo s'envole */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: phase === "fly" ? 0 : 1 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-gradient-to-br from-[#eef3fb] via-[#ffffff] to-[#dfe8f6]"
          />

          {/* Halo cobalt central léger (transform/opacity uniquement = 60fps) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: phase === "fly" ? 0 : 0.85,
              scale: phase === "fly" ? 1.5 : 1.15,
            }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-[360px] w-[360px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(106,163,255,0.34) 0%, rgba(21,96,212,0.1) 55%, rgba(255,255,255,0) 75%)",
            }}
          />

          {/* Ondes concentriques légères (sans backdropFilter coûteux) */}
          {INTRO_RINGS.map((ring, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.25 }}
              animate={{
                opacity: phase === "fly" ? 0 : [0, 0.85, 0],
                scale: [0.25, 1, 1.45],
              }}
              transition={{
                duration: 1.05,
                delay: ring.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ width: ring.size, height: ring.size }}
              className={`absolute rounded-full border ${ring.border} shadow-[inset_0_0_24px_rgba(106,163,255,0.22),0_0_22px_rgba(21,96,212,0.14)]`}
            />
          ))}

          {/* Badge logo qui vole exactement vers `#header-brand-mark` */}
          <motion.div
            initial={{ opacity: 0, scale: 0.65, x: 0, y: 0 }}
            animate={
              phase === "fly"
                ? {
                    opacity: 1,
                    x: target.x,
                    y: target.y,
                    scale: target.scale,
                  }
                : { opacity: 1, scale: 1, x: 0, y: 0 }
            }
            transition={
              phase === "fly"
                ? { duration: 0.64, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
            }
            className="relative z-10 flex h-[76px] w-[76px] items-center justify-center rounded-[1.6rem] bg-teal text-white shadow-[0_18px_42px_-12px_rgba(21,96,212,0.65)] will-change-transform"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-9 w-9"
            >
              <path
                d="M7.5 4.5C4.8 4.5 3.5 6.8 3.5 9.6c0 3.3 1.4 5.9 2.2 9.1.5 1.9 2.3 2.1 3 .2l1.6-4.1c.5-1.2 1.8-1.2 2.3 0l1.6 4.1c.7 1.9 2.5 1.7 3-.2.8-3.2 2.2-5.8 2.2-9.1 0-2.8-1.3-5.1-4-5.1-1.7 0-2.8.8-3.9 1.6-1.1-.8-2.2-1.6-4-1.6Z"
                fill="currentColor"
              />
            </svg>
          </motion.div>

          {/* Wordmark qui s'efface au moment du vol */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: phase === "fly" ? 0 : 1,
              y: phase === "fly" ? -6 : 0,
            }}
            transition={{ duration: 0.35 }}
            className="absolute mt-[132px] text-base font-bold tracking-[0.14em] text-ink"
          >
            AZUR<span className="text-teal">.</span>DENTAIRE
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
