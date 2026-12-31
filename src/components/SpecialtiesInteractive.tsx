"use client";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Clock, ShieldCheck } from "lucide-react";
import { MouseEvent, useState } from "react";
import { Specialty } from "@/lib/clinic-data";

/**
 * Liste interactive inspirée du .pidx de gajone.dev :
 * survoler un soin fait apparaître une fiche flottante qui suit le curseur.
 */
export function SpecialtiesInteractive({
  items,
  onSelect,
}: {
  items: Specialty[];
  onSelect: (spec: Specialty) => void;
}) {
  const [hovered, setHovered] = useState<Specialty | null>(null);
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const rotateRaw = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 280, damping: 28, mass: 0.45 });
  const springY = useSpring(mouseY, { stiffness: 280, damping: 28, mass: 0.45 });
  const springRotate = useSpring(rotateRaw, { stiffness: 180, damping: 22 });

  function computePos(clientX: number, clientY: number) {
    const w = 310;
    const h = 215;
    const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
    const vh = typeof window !== "undefined" ? window.innerHeight : 900;
    let x = clientX + 34;
    if (x + w + 24 > vw) x = Math.max(24, clientX - w - 34);
    const y = Math.max(96, Math.min(vh - h - 24, clientY - h / 2));
    return { x, y };
  }

  function handleEnter(spec: Specialty, e: MouseEvent<HTMLDivElement>) {
    const { x, y } = computePos(e.clientX, e.clientY);
    if (!hovered) {
      mouseX.jump(x);
      mouseY.jump(y);
      springX.jump(x);
      springY.jump(y);
    } else {
      mouseX.set(x);
      mouseY.set(y);
    }
    setHovered(spec);
  }

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (!hovered) return;
    const { x, y } = computePos(e.clientX, e.clientY);
    rotateRaw.set(Math.max(-3, Math.min(3, e.movementX * 0.18)));
    mouseX.set(x);
    mouseY.set(y);
  }

  return (
    <div
      className="relative"
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovered(null);
        rotateRaw.set(0);
      }}
    >
      <div className="divide-y divide-ink/[0.08] overflow-hidden rounded-3xl border border-ink/[0.08] bg-canvas shadow-[0_14px_40px_-28px_rgba(14,124,134,0.18)]">
        {items.map((spec, idx) => {
          const active = hovered?.id === spec.id;
          return (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              onMouseEnter={(e) => handleEnter(spec, e)}
              onClick={() => onSelect(spec)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(spec);
                }
              }}
              className={`group relative flex cursor-pointer flex-col gap-3 px-5 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6 ${
                active ? "bg-teal-tint/65" : "hover:bg-ice/60"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-dark via-teal to-teal-soft transition-opacity ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              />

              <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                <span className="font-mono text-xs font-semibold tabular-nums text-teal">
                  {spec.index}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[clamp(1.1rem,2vw,1.45rem)] font-semibold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1 group-hover:text-teal-dark">
                    {spec.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 max-w-xl text-sm text-muted">
                    {spec.short}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4 pl-8 sm:pl-0">
                <span className="hidden rounded-full bg-ice px-3 py-1 font-mono text-[11px] text-teal-dark md:inline-flex">
                  {spec.categoryLabel}
                </span>
                <span className="text-sm font-semibold text-ink">
                  {spec.priceFrom}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-teal/20 bg-canvas text-teal transition-all group-hover:rotate-45 group-hover:bg-teal group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Aperçu flottant au curseur */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="spec-preview"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.16 }}
            style={{ left: springX, top: springY, rotate: springRotate }}
            className="pointer-events-none fixed z-[45] hidden w-[310px] rounded-2xl border border-teal/20 bg-canvas/95 p-5 shadow-[0_24px_54px_-18px_rgba(14,124,134,0.34)] backdrop-blur-xl lg:block"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-teal-tint px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-dark">
                {hovered.index} · {hovered.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-muted">
                <Clock className="h-3 w-3 text-teal" />
                {hovered.duration}
              </span>
            </div>
            <p className="mt-3 text-[16px] font-bold tracking-tight text-ink">
              {hovered.name}
            </p>
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-soft">
              {hovered.description}
            </p>
            <div className="mt-3.5 flex items-center justify-between border-t border-ink/[0.07] pt-3 text-xs">
              <span className="inline-flex items-center gap-1 text-teal-dark font-medium">
                <ShieldCheck className="h-3.5 w-3.5" />
                {hovered.comfort}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-7 flex justify-center">
        <Link
          href="/soins"
          className="link-underline inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark"
        >
          Voir le guide complet de tous nos soins
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
