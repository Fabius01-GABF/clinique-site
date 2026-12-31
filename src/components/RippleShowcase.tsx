"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

const SLIDES = [
  {
    id: "01",
    tag: "Esthétique",
    title: "Sourire lumineux",
    caption: "Éclaircissement doux respectueux de l'émail.",
    src: "/images/hero-smile-bg.jpg",
    alt: "Sourire lumineux et naturel — Azur Dentaire",
  },
  {
    id: "02",
    tag: "Prévention",
    title: "Contrôle serein",
    caption: "Dépistage précis et détartrage ultrasons.",
    src: "/images/soin-checkup.jpg",
    alt: "Consultation de prévention dentaire douce",
  },
  {
    id: "03",
    tag: "Technologie",
    title: "Précision 3D",
    caption: "Empreinte numérique rapide sans pâte.",
    src: "/images/scanner-3d.jpg",
    alt: "Scanner dentaire 3D haute précision",
  },
  {
    id: "04",
    tag: "Cadre",
    title: "Cabinet apaisant",
    caption: "Lumière naturelle et stérilisation Classe B.",
    src: "/images/hero-cabinet.jpg",
    alt: "Salle de soin lumineuse Azur Dentaire",
  },
];

// Anneaux concentriques créant l'effet optique de réfraction façon Ripple-Effect.mp4
const RIPPLE_RINGS = [
  { inset: 0, scale: 1.08, rotate: -2.2, delay: 0 },
  { inset: 10, scale: 1.05, rotate: 1.6, delay: 0.06 },
  { inset: 22, scale: 1.03, rotate: -1.1, delay: 0.12 },
  { inset: 36, scale: 1.01, rotate: 0.7, delay: 0.18 },
];

export function RippleShowcase() {
  const [index, setIndex] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
      setPulseKey((k) => k + 1);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  const current = SLIDES[index];

  const selectSlide = (nextIdx: number) => {
    setIndex(nextIdx);
    setPulseKey((k) => k + 1);
  };

  return (
    <section className="relative overflow-hidden border-b border-ink/[0.08] bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-teal/15 bg-[#0f141c] shadow-[0_32px_70px_-34px_rgba(21,96,212,0.38)] sm:rounded-[2.5rem]">
          {/* Scène photographique à ondes de réfraction concentriques */}
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[21/10]">
            {/* Image de fond active */}
            <AnimatePresence mode="sync">
              <motion.div
                key={`base-${current.id}`}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1152px"
                  className="object-cover object-[50%_28%]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Anneaux optiques concentriques superposés (effet Ripple) */}
            <AnimatePresence mode="popLayout">
              <motion.div
                key={`ripple-${pulseKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {RIPPLE_RINGS.map((ring, idx) => (
                  <motion.div
                    key={idx}
                    initial={{
                      opacity: 0.85,
                      scale: 0.2,
                      rotate: ring.rotate * 3,
                    }}
                    animate={{
                      opacity: 0,
                      scale: ring.scale + 0.35,
                      rotate: ring.rotate,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: 1.25,
                      delay: ring.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute aspect-square w-[68%] rounded-full border border-white/60 shadow-[inset_0_0_40px_rgba(106,163,255,0.38),0_0_36px_rgba(21,96,212,0.3)] sm:w-[46%]"
                    style={{
                      backdropFilter: idx % 2 === 0 ? "blur(3px) contrast(1.06)" : "brightness(1.08)",
                    }}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Disque lentille de réfraction central subtil */}
            <motion.button
              type="button"
              onClick={() => selectSlide((index + 1) % SLIDES.length)}
              aria-label="Déclencher la transition vers la vue suivante"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="group absolute top-1/2 left-1/2 z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/15 text-white shadow-[0_14px_38px_rgba(15,20,28,0.32)] backdrop-blur-md transition-colors hover:bg-teal/80 sm:h-24 sm:w-24"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-teal shadow-md transition-transform group-hover:scale-110">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
            </motion.button>

            {/* Voile sombre doux pour la lisibilité des labels éditoriaux */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/30"
            />

            {/* Texte gauche façon Ripple-Effect.mp4 */}
            <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 p-5 sm:p-8">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-teal-soft">
                  <Sparkles className="h-3.5 w-3.5" />
                  Expérience {current.id} / 0{SLIDES.length}
                </p>
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={current.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl"
                  >
                    {current.title}
                  </motion.h2>
                </AnimatePresence>
              </div>

              <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
                {current.tag}
              </span>
            </div>

            {/* Barre inférieure : légende + sélecteur de scènes */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`cap-${current.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-sm text-sm text-white/90 sm:text-[15px]"
                >
                  {current.caption}
                </motion.p>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-2">
                {SLIDES.map((s, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => selectSlide(i)}
                      aria-label={`Voir la scène ${s.title}`}
                      className={`h-2 rounded-full transition-all ${
                        active
                          ? "w-10 bg-teal-soft"
                          : "w-2.5 bg-white/40 hover:bg-white/75"
                      }`}
                    />
                  );
                })}
                <Link
                  href="/rendez-vous"
                  className="ml-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-ink transition-colors hover:bg-teal hover:text-white"
                >
                  Réserver
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
