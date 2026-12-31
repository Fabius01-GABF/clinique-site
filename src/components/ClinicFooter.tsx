import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { CLINIC } from "@/lib/clinic-data";

export function ClinicFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-ink/[0.08] bg-ice">
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_0.95fr_1fr]">
          {/* Colonne Marque */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[17px] font-bold tracking-[0.04em] text-ink"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal text-white shadow-[0_8px_18px_-8px_rgba(21,96,212,0.65)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-4.5 w-4.5"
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

            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
              Des soins dentaires doux, expliqués et transparents pour adultes
              et enfants, avec urgences prioritaires 7j/7.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href="/rendez-vous"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-teal"
              >
                Prendre RDV
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={`https://wa.me/${CLINIC.phoneRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-ink/12 bg-canvas px-4 text-xs font-medium text-ink transition-colors hover:border-teal hover:text-teal-dark"
              >
                <MessageCircle className="h-3.5 w-3.5 text-teal" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Colonne Navigation */}
          <div>
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-teal-dark">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-ink-soft lg:grid-cols-1">
              <li>
                <Link href="/" className="transition-colors hover:text-teal">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/soins" className="transition-colors hover:text-teal">
                  Soins &amp; tarifs
                </Link>
              </li>
              <li>
                <Link
                  href="/premiere-visite"
                  className="transition-colors hover:text-teal"
                >
                  Première visite
                </Link>
              </li>
              <li>
                <Link href="/equipe" className="transition-colors hover:text-teal">
                  Équipe &amp; hygiène
                </Link>
              </li>
              <li>
                <Link
                  href="/conseils"
                  className="transition-colors hover:text-teal"
                >
                  Conseils
                </Link>
              </li>
              <li>
                <Link
                  href="/entreprises"
                  className="transition-colors hover:text-teal"
                >
                  Entreprises
                </Link>
              </li>
              <li>
                <Link
                  href="/confidentialite"
                  className="transition-colors hover:text-teal"
                >
                  Confidentialité
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne Horaires */}
          <div>
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-teal-dark">
              Horaires
            </h3>
            <div className="mt-4 space-y-3 rounded-2xl border border-ink/[0.07] bg-canvas p-4 text-sm text-ink-soft shadow-[0_10px_28px_-22px_rgba(21,96,212,0.22)]">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <div className="space-y-1">
                  <p className="font-medium text-ink">{CLINIC.hoursWeek}</p>
                  <p>{CLINIC.hoursSat}</p>
                </div>
              </div>
              <Link
                href="/urgence"
                className="flex items-center gap-2 rounded-xl bg-urgent-bg px-3 py-2 text-xs font-semibold text-urgent transition-colors hover:bg-urgent hover:text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {CLINIC.hoursUrgent} (112 / 118)
              </Link>
            </div>
          </div>

          {/* Colonne Contact */}
          <div>
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-teal-dark">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-soft">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span>{CLINIC.address}</span>
              </li>
              <li>
                <a
                  href={`tel:+${CLINIC.phoneRaw}`}
                  className="flex items-center gap-2.5 font-mono text-[13px] font-medium text-ink transition-colors hover:text-teal"
                >
                  <Phone className="h-4 w-4 shrink-0 text-teal" />
                  <span>{CLINIC.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-teal"
                >
                  <Mail className="h-4 w-4 shrink-0 text-teal" />
                  <span>{CLINIC.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre inférieure — centrée sur mobile, avec cœur en dégradé */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink/[0.08] pt-6 text-center text-xs text-muted sm:flex-row sm:text-left">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3.5 py-1.5 font-mono text-[10px] ring-1 ring-ink/[0.07]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal" />
            <span>{CLINIC.demoNote}</span>
          </p>

          <p className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-muted sm:justify-end">
            <span>© 2026 {CLINIC.name}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <span>Conçu &amp; développé avec</span>
              <svg
                viewBox="0 0 24 24"
                aria-label="amour"
                className="inline-block h-4 w-4 shrink-0 -translate-y-[0.5px]"
              >
                <defs>
                  <linearGradient
                    id="gabf-heart-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#1560d4" />
                    <stop offset="52%" stopColor="#6aa3ff" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#gabf-heart-grad)"
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                />
              </svg>
              <span>par</span>
            </span>
            <a
              href="https://gabf-graphika.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline decoration-teal/50 underline-offset-4 transition-colors hover:text-teal"
            >
              GABF GRAPHIKA
            </a>
          </p>
        </div>
      </div>

      {/* Filigrane monumental discret façon SMILÉA / DENTAX */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center text-[clamp(3.2rem,13vw,10.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.055em] text-teal/[0.06]"
      >
        AZUR.DENTAIRE
      </div>
    </footer>
  );
}
