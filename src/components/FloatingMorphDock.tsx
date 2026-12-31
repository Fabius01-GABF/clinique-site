"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Home,
  LayoutGrid,
  Phone,
  Users,
} from "lucide-react";
import { useState } from "react";

const DOCK_ITEMS = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/soins", label: "Soins", icon: LayoutGrid },
  { href: "/premiere-visite", label: "1ʳᵉ visite", icon: Compass },
  { href: "/equipe", label: "Équipe", icon: Users },
  { href: "/urgence", label: "Urgence", icon: AlertCircle, urgent: true },
  { href: "/conseils", label: "Conseils", icon: BookOpen },
  { href: "/rendez-vous", label: "RDV", icon: Calendar, primary: true },
  { href: "/contact", label: "Contact", icon: Phone },
];

/**
 * Dock d'action flottant global (présent sur toutes les pages) :
 * - Bouton circulaire platine qui se déploie en pilule complète
 * - Bouton Retour (history.back)
 * - Accès à toutes les pages du menu sans hamburger
 */
export function FloatingMorphDock() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="fixed bottom-4 left-1/2 z-50 max-w-[calc(100vw-20px)] -translate-x-1/2 sm:bottom-5">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className="flex items-center gap-1 overflow-x-auto rounded-full border border-white/80 bg-[#f0f4fa]/94 p-1.5 shadow-[0_18px_40px_-14px_rgba(15,20,28,0.28),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {open && (
            <>
              {/* Bouton Retour en arrière */}
              <motion.div
                key="dock-back"
                initial={{ opacity: 0, scale: 0.6, x: -8 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.6, x: -8 }}
                transition={{ duration: 0.18 }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    if (window.history.length > 1) {
                      router.back();
                    } else {
                      router.push("/");
                    }
                  }}
                  aria-label="Page précédente"
                  title="Retour"
                  className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink transition-colors hover:border-teal hover:text-teal sm:h-11 sm:w-11"
                >
                  <ArrowLeft className="h-[17px] w-[17px]" strokeWidth={1.9} />
                  <span className="pointer-events-none absolute -top-9 hidden rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] font-medium whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block">
                    Retour
                  </span>
                </button>
              </motion.div>

              {DOCK_ITEMS.map((item, idx) => {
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
                      delay: idx * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      prefetch={false}
                      onClick={() => setOpen(false)}
                      aria-label={item.label}
                      title={item.label}
                      className={`group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors sm:h-11 sm:w-11 ${
                        item.primary
                          ? "bg-teal text-white shadow-[0_8px_18px_-8px_rgba(21,96,212,0.75)] hover:bg-teal-dark"
                          : item.urgent
                            ? active
                              ? "bg-urgent text-white"
                              : "bg-urgent-bg text-urgent hover:bg-urgent hover:text-white"
                            : active
                              ? "bg-canvas text-teal shadow-xs"
                              : "text-ink-soft hover:bg-canvas hover:text-ink"
                      }`}
                    >
                      <Icon className="h-[17px] w-[17px]" strokeWidth={1.85} />
                      <span className="pointer-events-none absolute -top-9 hidden rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] font-medium whitespace-nowrap text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block">
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </>
          )}
        </AnimatePresence>

        {/* Bouton circulaire principal qui déploie / replie la pilule */}
        <motion.button
          layout
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Replier le menu" : "Ouvrir le menu"}
          whileTap={{ scale: 0.92 }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-canvas text-ink shadow-[0_4px_12px_-4px_rgba(15,20,28,0.22)] transition-colors hover:text-teal sm:h-11 sm:w-11"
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
