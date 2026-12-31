import Link from "next/link";
import {
  AlertCircle,
  MessageCircle,
  Navigation,
  Phone,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { CLINIC, URGENCY_SIGNS } from "@/lib/clinic-data";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";

export const metadata = {
  title: "Urgence dentaire | Azur Dentaire",
  description:
    "Que faire en cas de douleur soudaine, dent cassée ou gonflement ? Appels prioritaires, numéros d'urgence (112 / 118) et gestes immédiats.",
};

const BROKEN_TOOTH_STEPS = [
  "Restez calme et rincez délicatement la bouche à l'eau tiède.",
  "Si la dent est tombée, tenez-la uniquement par la couronne (jamais par la racine).",
  "Conservez le fragment ou la dent dans du lait froid ou du sérum physiologique.",
  "Appliquez une compresse froide sur la joue pour limiter le gonflement.",
  "Contactez le cabinet sans attendre pour une prise en charge prioritaire.",
];

export default function UrgencePage() {
  return (
    <>
      <ClinicHeader />
      <main id="contenu-principal" className="min-h-screen bg-transparent pt-28 pb-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-[2rem] border border-urgent/25 bg-urgent-bg p-7 sm:p-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-urgent px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white">
              <span className="h-2 w-2 rounded-full bg-white pulse-urgent" />
              Urgences dentaires · 7j/7
            </span>

            <h1 className="mt-4 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-ink">
              Douleur soudaine ou{" "}
              <span className="font-serif-editorial text-[1.14em] font-normal text-urgent">dent cassée ?</span>
            </h1>

            <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-ink-soft">
              Une urgence ne passe pas par le formulaire classique : appelez
              directement notre ligne prioritaire pour être orienté rapidement.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`tel:+${CLINIC.phoneRaw}`}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-urgent px-7 text-[15px] font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" />
                Appeler · {CLINIC.phone}
              </a>
              <a
                href={`https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(
                  "Bonjour Azur Dentaire, j'ai une urgence dentaire."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-urgent/30 bg-canvas px-6 text-[14.5px] font-semibold text-urgent hover:bg-urgent/5"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp prioritaire
              </a>
              <a
                href="https://maps.google.com/?q=Haie+Vive+Cotonou"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-ink/15 bg-canvas px-5 text-[14px] font-medium text-ink hover:border-teal"
              >
                <Navigation className="h-4 w-4" />
                Itinéraire
              </a>
            </div>
          </div>

          {/* Numéros vitaux (SAMU 112 / Pompiers 118 — cahier des charges Alizé) */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-[2rem] border border-urgent/20 bg-canvas p-7">
              <div className="flex items-center gap-2.5 text-urgent">
                <ShieldAlert className="h-5 w-5" />
                <h2 className="text-lg font-bold text-ink">
                  Signes graves — Appelez les secours
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                En cas de difficulté à respirer ou à avaler, de gonflement
                important du visage, de saignement qui ne s&apos;arrête pas ou de
                traumatisme de la tête, contactez immédiatement :
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href="tel:112"
                  className="flex flex-col items-center justify-center rounded-2xl border border-urgent/25 bg-urgent-bg py-4 text-center transition-colors hover:bg-urgent hover:text-white"
                >
                  <span className="text-2xl font-bold tracking-tight">112</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                    SAMU / Urgences
                  </span>
                </a>
                <a
                  href="tel:118"
                  className="flex flex-col items-center justify-center rounded-2xl border border-urgent/25 bg-urgent-bg py-4 text-center transition-colors hover:bg-urgent hover:text-white"
                >
                  <span className="text-2xl font-bold tracking-tight">118</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                    Pompiers
                  </span>
                </a>
              </div>

              <ul className="mt-5 space-y-2 border-t border-ink/[0.08] pt-4 text-xs text-ink-soft">
                {URGENCY_SIGNS.map((sign) => (
                  <li key={sign} className="flex items-center gap-2">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0 text-urgent" />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-ink/[0.08] bg-ice/65 p-7">
              <div className="flex items-center gap-2.5 text-teal-dark">
                <Sparkles className="h-5 w-5" />
                <h2 className="text-lg font-bold text-ink">
                  Dent cassée ou tombée
                </h2>
              </div>
              <ol className="mt-5 space-y-3 text-sm leading-relaxed text-ink-soft">
                {BROKEN_TOOTH_STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-tint font-mono text-[11px] font-bold text-teal-dark">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Mention déontologique issue du cahier des charges */}
          <div className="mt-8 rounded-2xl border border-ink/[0.08] bg-canvas p-5 text-center text-xs leading-relaxed text-muted">
            Le site ne pose aucun diagnostic et ne recommande aucun médicament.
            Les numéros d&apos;urgence sont donnés à titre indicatif et doivent
            être revérifiés avant toute mise en ligne définitive. ·{" "}
            <Link
              href="/contact"
              className="font-semibold text-teal-dark underline underline-offset-4"
            >
              Voir l&apos;accès au cabinet
            </Link>
          </div>
        </div>
      </main>
      <ClinicFooter />
    </>
  );
}
