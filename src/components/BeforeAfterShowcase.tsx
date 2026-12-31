"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { useState } from "react";

const SHADES = [
  { code: "A3", hex: "#D8C690" },
  { code: "A2", hex: "#E3D6AD" },
  { code: "A1", hex: "#ECE4C8" },
  { code: "B2", hex: "#F1ECE0" },
  { code: "B1", hex: "#F7F7F3" },
  { code: "BL", hex: "#FFFFFF" },
];

export function BeforeAfterShowcase() {
  const [split, setSplit] = useState(52);

  return (
    <section
      id="resultats"
      className="scroll-mt-24 border-b border-ink/[0.08] bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          {/* Colonne gauche : nuancier teintes A3 → B1 façon SMILÉA, charte DENTAX */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Résultats · Éclaircissement
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink">
              Un sourire visiblement{" "}
              <span className="font-serif-editorial text-[1.15em] font-normal text-teal">
                plus lumineux.
              </span>
            </h2>

            {/* Nuancier compact */}
            <div className="mt-7 rounded-3xl border border-ink/[0.08] bg-ice/75 p-5">
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em]">
                <span className="text-muted">Avant · A3</span>
                <span className="font-semibold text-teal-dark">Après · B1</span>
              </div>

              <div className="mt-3 grid grid-cols-6 gap-2">
                {SHADES.map((s) => (
                  <div key={s.code} className="text-center">
                    <div
                      className="h-10 w-full rounded-xl border border-ink/10 shadow-2xs"
                      style={{ backgroundColor: s.hex }}
                    />
                    <span className="mt-1.5 block font-mono text-[10px] font-medium text-muted">
                      {s.code}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 divide-x divide-ink/[0.08] border-t border-ink/[0.08] pt-4">
                <div>
                  <p className="text-xl font-bold tracking-tight text-ink">60m</p>
                  <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    Séance
                  </p>
                </div>
                <div className="pl-4">
                  <p className="text-xl font-bold tracking-tight text-teal-dark">
                    Doux
                  </p>
                  <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    Émail protégé
                  </p>
                </div>
                <div className="pl-4">
                  <p className="text-xl font-bold tracking-tight text-ink">2 ans</p>
                  <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    Tenue moy.
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/rendez-vous?motif=blanchiment"
              className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-teal-dark"
            >
              Réserver un éclaircissement
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Colonne droite : comparateur interactif par glissement */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-[2rem] border border-ink/[0.08] bg-ice shadow-[0_24px_56px_-28px_rgba(21,96,212,0.28)]">
              {/* Image APRÈS (fond lumineux) */}
              <Image
                src="/images/sourire-patient.jpg"
                alt="Résultat après éclaircissement dentaire (simulation illustrative)"
                fill
                sizes="(max-width: 1024px) 95vw, 600px"
                className="object-cover brightness-105 contrast-[1.03]"
              />

              {/* Image AVANT (teinte légèrement plus chaude / atténuée pour illustrer le contraste) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              >
                <Image
                  src="/images/sourire-patient.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 95vw, 600px"
                  className="object-cover sepia-[0.28] brightness-95 saturate-[0.85]"
                />
              </div>

              {/* Ligne de séparation + poignée cobalt */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_12px_rgba(21,96,212,0.5)]"
                style={{ left: `${split}%` }}
              >
                <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-teal text-white shadow-lg">
                  <MoveHorizontal className="h-4 w-4" />
                </span>
              </div>

              {/* Badges discrets Avant / Après */}
              <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-ink/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                Avant
              </span>
              <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-full bg-teal/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                Après
              </span>

              {/* Contrôle range accessible sur toute la surface */}
              <input
                type="range"
                min={10}
                max={90}
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Comparer avant et après éclaircissement dentaire"
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Simulation visuelle illustrative · Glissez pour comparer
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
