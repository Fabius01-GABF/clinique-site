"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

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

      {/* Pilule flottante centrée inspirée de GABF.GRAPHIKA — zéro menu hamburger */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6">
        <div
          className={`pointer-events-auto mx-auto flex max-w-5xl items-center justify-center rounded-full border px-5 py-2.5 backdrop-blur-xl transition-all duration-300 md:justify-between md:px-6 ${
            scrolled
              ? "border-ink/10 bg-canvas/92 shadow-[0_14px_38px_-16px_rgba(15,20,28,0.22)]"
              : "border-white/80 bg-canvas/82 shadow-[0_10px_30px_-14px_rgba(15,20,28,0.14)]"
          }`}
        >
          {/* Logo texte pur : centré sur mobile, aligné à gauche sur desktop */}
          <Link
            href="/"
            className="inline-flex min-h-[38px] items-center justify-center text-[15px] font-bold tracking-[0.04em] text-ink transition-opacity hover:opacity-80 md:text-[15.5px]"
          >
            AZUR<span className="text-teal">.</span>DENTAIRE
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
