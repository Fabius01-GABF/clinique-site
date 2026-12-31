"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { ToothMosaicBackdrop } from "@/components/ToothMosaicBackdrop";

const LINKS = [
  { href: "/soins", label: "Soins" },
  { href: "/premiere-visite", label: "1ʳᵉ visite" },
  { href: "/equipe", label: "Équipe" },
  { href: "/urgence", label: "Urgence" },
  { href: "/conseils", label: "Conseils" },
  { href: "/contact", label: "Contact" },
];

export function ClinicHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Barre de progression fine en haut */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left"
        style={{
          scaleX: progress,
          background:
            "linear-gradient(90deg, #0b439e 0%, #1560d4 55%, #6aa3ff 100%)",
        }}
      />

      {/* Mosaïque fondue d'icônes dent directement derrière la pilule d'en-tête */}
      <ToothMosaicBackdrop />

      {/* Pilule flottante effet verre blanc-bleu légèrement inclinée vers la droite */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6">
        <div
          className={`pointer-events-auto mx-auto flex max-w-[260px] rotate-[1.1deg] items-center justify-center rounded-full border px-3.5 py-1.5 backdrop-blur-md transition-all duration-300 md:max-w-5xl md:rotate-[0.65deg] md:justify-between md:px-5 md:py-2 ${
            scrolled
              ? "border-teal/20 shadow-[0_14px_40px_-14px_rgba(21,96,212,0.24),inset_0_1px_1px_rgba(255,255,255,0.92)]"
              : "border-teal/15 shadow-[0_10px_32px_-14px_rgba(21,96,212,0.16),inset_0_1px_1px_rgba(255,255,255,0.88)]"
          }`}
          style={{
            background: scrolled
              ? "linear-gradient(125deg, rgba(255,255,255,0.84) 0%, rgba(235,243,255,0.76) 55%, rgba(219,233,254,0.78) 100%)"
              : "linear-gradient(125deg, rgba(255,255,255,0.72) 0%, rgba(235,243,255,0.6) 55%, rgba(219,233,254,0.64) 100%)",
          }}
        >
          {/* Logo + texte pur : centré sur mobile, aligné à gauche sur desktop */}
          <Link
            href="/"
            className="inline-flex min-h-[34px] items-center justify-center gap-2 text-[13.5px] font-bold tracking-[0.04em] text-ink transition-opacity hover:opacity-85 md:min-h-[38px] md:gap-2.5 md:text-[15.5px]"
          >
            <span
              id="header-brand-mark"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal text-white shadow-[0_6px_16px_-6px_rgba(21,96,212,0.75)] md:h-8 md:w-8 md:rounded-xl"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-3.5 w-3.5 md:h-4 md:w-4"
              >
                <path
                  d="M7.5 4.5C4.8 4.5 3.5 6.8 3.5 9.6c0 3.3 1.4 5.9 2.2 9.1.5 1.9 2.3 2.1 3 .2l1.6-4.1c.5-1.2 1.8-1.2 2.3 0l1.6 4.1c.7 1.9 2.5 1.7 3-.2.8-3.2 2.2-5.8 2.2-9.1 0-2.8-1.3-5.1-4-5.1-1.7 0-2.8.8-3.9 1.6-1.1-.8-2.2-1.6-4-1.6Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span>
              AZUR<span className="text-teal">.</span>DENTAIRE
            </span>
          </Link>

          {/* Navigation desktop */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 md:flex"
          >
            {LINKS.map((link) => {
              const active = pathname === link.href;
              const isUrgent = link.href === "/urgence";
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                    isUrgent
                      ? active
                        ? "bg-urgent text-white"
                        : "text-urgent hover:bg-urgent-bg"
                      : active
                        ? "bg-teal-tint text-teal-dark"
                        : "text-ink-soft hover:bg-ice hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA principal desktop */}
          <Link
            href="/rendez-vous"
            className="hidden min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-ink px-5 text-[13px] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(15,20,28,0.5)] transition-all hover:-translate-y-0.5 hover:bg-teal md:inline-flex"
          >
            Prendre RDV
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>
    </>
  );
}
