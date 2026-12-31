"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const REEL_SLIDES = [
  {
    id: "cabinet",
    kicker: "01 · La salle de soin",
    caption: "Lumière naturelle, silence et équipements de précision.",
    image: "/images/hero-cabinet.jpg",
  },
  {
    id: "consultation",
    kicker: "02 · L'écoute humaine",
    caption: "Chaque geste expliqué simplement avant de commencer.",
    image: "/images/soin-consultation.jpg",
  },
  {
    id: "scanner",
    kicker: "03 · Scanner 3D numérique",
    caption: "Empreintes confortables sans pâte et diagnostic immédiat.",
    image: "/images/scanner-3d.jpg",
  },
  {
    id: "equipe",
    kicker: "04 · Notre équipe",
    caption: "Trois spécialistes complémentaires dédiés à votre sourire.",
    image: "/images/equipe-medecins.jpg",
  },
  {
    id: "sterilisation",
    kicker: "05 · Stérilisation Classe B",
    caption: "Hygiène de niveau hospitalier traçable entre chaque patient.",
    image: "/images/sterilisation-lab.jpg",
  },
];

/**
 * Reel cinématographique plein cadre inspiré d'adamperlis.com :
 * - S'élargit fluidement au scroll (`scale` + `borderRadius`)
 * - Effet Ken Burns lent + fondus enchaînés façon vidéo haute définition
 */
export function CinematicReel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.91, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [36, 24]);

  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % REEL_SLIDES.length);
    }, 4500);
    return () => clearInterval(id);
  }, [playing]);

  const current = REEL_SLIDES[index];

  return (
    <section
      ref={wrapRef}
      className="relative overflow-hidden border-b border-ink/[0.06] bg-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Visite immersive
            </p>
            <h2 className="mt-2.5 text-[clamp(1.8rem,3.8vw,2.8rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
              Entrez dans{" "}
              <span className="text-teal-gradient">l&apos;univers du cabinet.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Mettre en pause" : "Reprendre la lecture"}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-ink/10 bg-ice px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft hover:border-teal/40 hover:text-teal-dark"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                Lecture
              </>
            )}
          </button>
        </div>

        {/* Cadre vidéo cinématographique élargi au scroll */}
        <motion.div
          style={{ scale, borderRadius: radius }}
          className="relative aspect-[16/9] w-full overflow-hidden border border-ink/[0.08] bg-ink shadow-[0_30px_70px_-34px_rgba(15,20,28,0.42)] will-change-transform"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={current.image}
                alt={current.caption}
                fill
                sizes="(max-width: 1200px) 96vw, 1152px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent"
          />

          {/* Légende + barres de chapitres */}
          <div className="absolute right-5 bottom-5 left-5 sm:right-8 sm:bottom-7 sm:left-8">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-teal-soft">
              {current.kicker}
            </p>
            <p className="mt-1 max-w-xl text-[clamp(1.05rem,2.4vw,1.65rem)] font-semibold leading-snug text-white">
              {current.caption}
            </p>

            {/* Sélecteur de chapitres */}
            <div className="mt-4 grid grid-cols-5 gap-2">
              {REEL_SLIDES.map((slide, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Afficher ${slide.kicker}`}
                    onClick={() => setIndex(idx)}
                    className="group relative h-1.5 overflow-hidden rounded-full bg-white/25"
                  >
                    {active && (
                      <motion.span
                        key={`${slide.id}-${playing}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: playing ? 1 : 1 }}
                        transition={{
                          duration: playing ? 4.5 : 0.25,
                          ease: "linear",
                        }}
                        className="absolute inset-0 origin-left rounded-full bg-teal-soft"
                      />
                    )}
                    {idx < index && (
                      <span className="absolute inset-0 rounded-full bg-white/80" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
