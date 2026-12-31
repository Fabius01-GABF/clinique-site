"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Rotate3d } from "lucide-react";
import { useState } from "react";
import { ImplantArch3D } from "@/components/ImplantArch3D";

interface ArchPoint {
  id: string;
  num: string;
  title: string;
  short: string;
  detail: string;
  desktopPos: string;
  dotPos: string;
}

const ARCH_POINTS: ArchPoint[] = [
  {
    id: "guide-3d",
    num: "01",
    title: "Implant guidé 3D",
    short: "Planification numérique par scanner avant l'intervention.",
    detail:
      "Un guide chirurgical sur mesure assure un positionnement millimétré, réduit la durée d'intervention et favorise une récupération plus sereine.",
    desktopPos: "lg:left-0 lg:top-6",
    dotPos: "left-[54%] top-[62%]",
  },
  {
    id: "couronne",
    num: "02",
    title: "Couronne céramique",
    short: "Teinte naturelle accordée à vos dents voisines.",
    detail:
      "Sculptée sur mesure à partir de votre empreinte numérique, la couronne céramique reproduit la translucidité et la résistance d'une dent naturelle.",
    desktopPos: "lg:right-0 lg:top-6",
    dotPos: "left-[61%] top-[27%]",
  },
  {
    id: "restauration",
    num: "03",
    title: "Restauration complète",
    short: "Remplacement d'une arcade entière en solution fixe.",
    detail:
      "Lorsque plusieurs dents manquent, des prothèses fixées sur implants redonnent confort de mastication et stabilité durable sans appareil amovible.",
    desktopPos: "lg:left-0 lg:bottom-6",
    dotPos: "left-[36%] top-[58%]",
  },
  {
    id: "pose",
    num: "04",
    title: "Pose maîtrisée",
    short: "Anesthésie locale douce & salle de chirurgie stérile.",
    detail:
      "Chaque intervention est réalisée sous protocole d'asepsie strict avec une prise en charge de la douleur adaptée et un suivi post-opératoire rapproché.",
    desktopPos: "lg:right-0 lg:bottom-6",
    dotPos: "left-[63%] top-[47%]",
  },
];

export function ImplantArchDiagram() {
  const [activeId, setActiveId] = useState<string>(ARCH_POINTS[0].id);
  const active =
    ARCH_POINTS.find((point) => point.id === activeId) ?? ARCH_POINTS[0];

  return (
    <section
      id="implantologie-3d"
      className="scroll-mt-24 border-b border-ink/[0.08] bg-canvas py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Implantologie &amp; Précision 3D
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
              Une solution pensée pour{" "}
              <span className="font-serif-editorial text-[1.15em] font-normal text-teal">
                chaque
              </span>{" "}
              cas clinique.
            </h2>
          </div>

          <Link
            href="/rendez-vous?motif=implant"
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 self-start rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark md:self-auto"
          >
            Bilan implantologie
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Zone schématique interactive : 4 callouts autour du visuel 3D sur desktop */}
        <div className="relative mt-10 lg:mt-14">
          <div className="relative mx-auto max-w-4xl lg:min-h-[460px] lg:px-40">
            {/* Scène centrale 3D WebGL en rotation continue */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5 }}
              className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-[2rem] border border-teal/15 bg-gradient-to-b from-canvas via-ice/65 to-ice-deep/55 shadow-[0_24px_56px_-30px_rgba(21,96,212,0.28)]"
            >
              {/* Halo cobalt très doux derrière l'arcade 3D */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(50% 50% at 52% 48%, rgba(106,163,255,0.26) 0%, rgba(255,255,255,0) 72%)",
                }}
              />

              <div className="relative z-10 h-full w-full">
                <ImplantArch3D />
              </div>

              <span className="pointer-events-none absolute bottom-3.5 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-teal/15 bg-canvas/85 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal-dark backdrop-blur-md">
                <Rotate3d className="h-3.5 w-3.5" />
                3D en rotation · Glisser pour orienter
              </span>

              {/* Points repères interactifs sur le schéma (desktop) */}
              {ARCH_POINTS.map((point) => {
                const isActive = point.id === activeId;
                return (
                  <button
                    key={point.id}
                    type="button"
                    onClick={() => setActiveId(point.id)}
                    aria-label={`Voir le détail : ${point.title}`}
                    className={`hidden lg:flex absolute z-20 h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition-all ${point.dotPos} ${
                      isActive
                        ? "scale-110 border-white bg-teal text-white shadow-[0_0_0_6px_rgba(21,96,212,0.24)]"
                        : "border-teal/60 bg-canvas/95 text-teal-dark hover:scale-105 hover:bg-teal-tint"
                    }`}
                  >
                    <span className="font-mono text-[10px] font-bold">
                      {point.num}
                    </span>
                  </button>
                );
              })}
            </motion.div>

            {/* 4 cartes callout flottantes positionnées autour du visuel (desktop) */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:contents">
              {ARCH_POINTS.map((point) => {
                const isActive = point.id === activeId;
                return (
                  <button
                    key={point.id}
                    type="button"
                    onClick={() => setActiveId(point.id)}
                    className={`group flex min-h-[44px] w-full flex-col rounded-2xl border p-4 text-left transition-all lg:absolute lg:z-30 lg:w-56 ${point.desktopPos} ${
                      isActive
                        ? "border-teal bg-ice shadow-[0_14px_34px_-18px_rgba(21,96,212,0.42)]"
                        : "border-ink/[0.08] bg-canvas/95 hover:border-teal/40 hover:bg-ice/60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
                          isActive ? "text-teal" : "text-muted"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isActive ? "bg-teal pulse-teal" : "bg-ink/20"
                          }`}
                        />
                        {point.num}
                      </span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-teal" : "text-muted"
                        }`}
                      />
                    </div>
                    <p className="mt-2 text-[14.5px] font-semibold text-ink">
                      {point.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                      {point.short}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bandeau de détail synchronisé avec le point sélectionné */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-8 flex max-w-4xl flex-col justify-between gap-4 rounded-3xl border border-teal/15 bg-ice/75 p-5 sm:flex-row sm:items-center sm:p-6"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-teal-dark">
                  Étape {active.num} · {active.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  {active.detail}
                </p>
              </div>
            </div>
            <Link
              href="/rendez-vous?motif=implant"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-teal px-5 text-xs font-semibold text-white transition-colors hover:bg-teal-dark"
            >
              Prendre RDV
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Modélisation 3D interactive · Plan de traitement personnalisé sur devis
          </p>
        </div>
      </div>
    </section>
  );
}
