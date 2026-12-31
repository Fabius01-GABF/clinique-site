"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CLINIC } from "@/lib/clinic-data";

const LINKS = [
  { href: "/soins", label: "Soins" },
  { href: "/equipe", label: "Équipe" },
  { href: "/rendez-vous", label: "Rendez-vous" },
  { href: "/contact", label: "Contact" },
];

export function ClinicHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left"
        style={{
          scaleX: progress,
          background:
            "linear-gradient(90deg, #0b636b 0%, #0e7c86 55%, #4db6be 100%)",
        }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-ink/[0.08] bg-canvas/90 py-2.5 shadow-[0_8px_30px_-20px_rgba(15,36,41,0.18)] backdrop-blur-xl"
            : "bg-canvas/75 py-3.5 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="flex min-h-[44px] items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal text-white shadow-[0_8px_20px_-10px_rgba(14,124,134,0.65)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path
                  d="M7.5 4.5C4.8 4.5 3.5 6.8 3.5 9.6c0 3.3 1.4 5.9 2.2 9.1.5 1.9 2.3 2.1 3 .2l1.6-4.1c.5-1.2 1.8-1.2 2.3 0l1.6 4.1c.7 1.9 2.5 1.7 3-.2.8-3.2 2.2-5.8 2.2-9.1 0-2.8-1.3-5.1-4-5.1-1.7 0-2.8.8-3.9 1.6-1.1-.8-2.2-1.6-4-1.6Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[15.5px] font-semibold tracking-tight text-ink">
                {CLINIC.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {CLINIC.city}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-2 md:flex"
          >
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                    active
                      ? "bg-teal-tint text-teal-dark"
                      : "text-ink-soft hover:bg-ice hover:text-teal-dark"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/contact#urgence"
              className="hidden min-h-[44px] items-center gap-1.5 rounded-full border border-urgent/20 bg-urgent-bg px-3.5 text-[13px] font-medium text-urgent transition-colors hover:bg-urgent hover:text-white lg:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              Urgences
            </Link>

            <Link
              href="/rendez-vous"
              className="hidden min-h-[44px] items-center justify-center rounded-full bg-teal px-5 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(14,124,134,0.65)] transition-all hover:-translate-y-0.5 hover:bg-teal-dark sm:inline-flex"
            >
              Prendre RDV
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-ink/[0.08] bg-canvas px-5 py-4 shadow-lg md:hidden">
            <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
              <Link
                href="/"
                className="flex min-h-[46px] items-center rounded-xl px-3 text-[15px] font-medium text-ink hover:bg-ice"
              >
                Accueil
              </Link>
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex min-h-[46px] items-center rounded-xl px-3 text-[15px] font-medium text-ink hover:bg-ice"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/rendez-vous"
                className="mt-2 flex min-h-[48px] items-center justify-center rounded-full bg-teal px-5 text-[14.5px] font-semibold text-white"
              >
                Prendre rendez-vous
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
