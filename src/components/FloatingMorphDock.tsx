"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutGrid,
  Phone,
  Users,
} from "lucide-react";
import { useState } from "react";

const DOCK_ITEMS = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/soins", label: "Soins", icon: LayoutGrid },
  { href: "/equipe", label: "Équipe", icon: Users },
  { href: "/rendez-vous", label: "RDV", icon: Calendar, primary: true },
  { href: "/contact", label: "Contact", icon: Phone },
];

/**
 * Dock d'action flottant inspiré de Scene.mp4 :
 * un bouton circulaire platine qui se déploie avec une physique ressort
 * en barre de navigation pilule épurée.
 */
export function FloatingMorphDock() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className="flex items-center gap-1 rounded-full border border-white/80 bg-[#f0f4fa]/92 p-1.5 shadow-[0_18px_40px_-14px_rgba(15,20,28,0.28),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xl"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {open &&
            DOCK_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, scale: 0.6, x: -8 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.6, x: -8 }}
                  transition={{
                    duration: 0.2,
                    delay: idx * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-label={item.label}
                    title={item.label}
                    className={`group relative flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                      item.primary
                        ? "bg-teal text-white shadow-[0_8px_18px_-8px_rgba(21,96,212,0.75)] hover:bg-teal-dark"
                        : active
                          ? "bg-canvas text-teal shadow-xs"
                          : "text-ink-soft hover:bg-canvas hover:text-ink"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                    <span className="pointer-events-none absolute -top-9 hidden rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] font-medium whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
        </AnimatePresence>

        {/* Bouton circulaire principal qui déploie / replie la pilule */}
        <motion.button
          layout
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Replier la barre rapide" : "Ouvrir la barre rapide"}
          whileTap={{ scale: 0.92 }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canvas text-ink shadow-[0_4px_12px_-4px_rgba(15,20,28,0.2)] transition-colors hover:text-teal"
        >
          {open ? (
            <ChevronLeft className="h-5 w-5" strokeWidth={2} />
          ) : (
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          )}
        </motion.button>
      </motion.div>
    </div>
  );
}
