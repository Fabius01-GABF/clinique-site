import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { CLINIC } from "@/lib/clinic-data";

export function ClinicFooter() {
  return (
    <footer className="border-t border-ink/[0.08] bg-ice">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="text-[16px] font-semibold tracking-tight text-ink">
              {CLINIC.name}
            </p>
            <p className="text-sm leading-relaxed text-muted">
              {CLINIC.subtitle}. Des soins doux, modernes et transparents au
              cœur de {CLINIC.city}.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Navigation
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-ink-soft">
              <li>
                <Link href="/" className="hover:text-teal-dark">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/soins" className="hover:text-teal-dark">
                  Nos soins &amp; tarifs
                </Link>
              </li>
              <li>
                <Link href="/premiere-visite" className="hover:text-teal-dark">
                  Première visite
                </Link>
              </li>
              <li>
                <Link href="/equipe" className="hover:text-teal-dark">
                  Équipe &amp; hygiène
                </Link>
              </li>
              <li>
                <Link href="/conseils" className="hover:text-teal-dark">
                  Conseils &amp; prévention
                </Link>
              </li>
              <li>
                <Link href="/entreprises" className="hover:text-teal-dark">
                  Offre entreprises
                </Link>
              </li>
              <li>
                <Link href="/urgence" className="font-medium text-urgent hover:underline">
                  Urgences (112 / 118)
                </Link>
              </li>
              <li>
                <Link href="/confidentialite" className="hover:text-teal-dark">
                  Confidentialité &amp; mentions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Horaires
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-ink-soft">
              <li>{CLINIC.hoursWeek}</li>
              <li>{CLINIC.hoursSat}</li>
              <li className="font-medium text-urgent">{CLINIC.hoursUrgent}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Contact
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-ink-soft">
              <li>{CLINIC.address}</li>
              <li className="font-mono text-[13px]">{CLINIC.phone}</li>
              <li>{CLINIC.email}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ink/[0.08] pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 font-mono text-[10px] ring-1 ring-ink/[0.07]">
            <ShieldCheck className="h-3.5 w-3.5 text-teal" />
            {CLINIC.demoNote}
          </p>
          <p className="text-xs text-muted">
            © 2026 {CLINIC.name} · Conçu &amp; développé avec passion par{" "}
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
    </footer>
  );
}
