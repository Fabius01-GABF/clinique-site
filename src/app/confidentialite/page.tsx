import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { CLINIC } from "@/lib/clinic-data";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";

export const metadata = {
  title: "Confidentialité & mentions légales | Azur Dentaire",
  description:
    "Politique de confidentialité, minimisation des données de santé, droits d'accès et mentions légales du site Azur Dentaire.",
};

const SECTIONS = [
  {
    title: "1. Caractère de démonstration",
    body: "Ce site constitue une démonstration vitrine conçue par GABF GRAPHIKA. Les coordonnées, praticiens, photos d'illustration et tarifs présentés sont indicatifs et doivent être validés par le cabinet avant toute mise en ligne officielle.",
  },
  {
    title: "2. Minimisation des données",
    body: "Les demandes de rendez-vous recueillent uniquement les informations strictement nécessaires à la prise de contact (nom, téléphone, créneau souhaité). Aucun champ libre médical ni diagnostic n'est collecté en ligne.",
  },
  {
    title: "3. Protection & confidentialité",
    body: "Dans le cadre d'une mise en production réelle au Bénin, la conformité au Code du numérique et aux recommandations de l'APDP doit être vérifiée : chiffrement HTTPS, accès restreint au personnel habilité, consentement explicite et journalisation des consultations.",
  },
  {
    title: "4. Vos droits",
    body: "Tout patient dispose d'un droit d'accès, de rectification et de suppression de ses coordonnées sur simple demande auprès du cabinet.",
  },
];

export default function ConfidentialitePage() {
  return (
    <>
      <ClinicHeader />
      <main id="contenu-principal" className="min-h-screen bg-transparent pt-28 pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-tint px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-teal-dark">
            <ShieldCheck className="h-3.5 w-3.5" />
            Confidentialité &amp; Mentions
          </span>

          <h1 className="mt-4 text-[clamp(2rem,4.5vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.035em] text-ink">
            Vos données restent{" "}
            <span className="font-serif-editorial font-normal text-teal">
              protégées.
            </span>
          </h1>

          <div className="mt-10 space-y-5">
            {SECTIONS.map((s) => (
              <section
                key={s.title}
                className="rounded-3xl border border-ink/[0.08] bg-ice/55 p-6 sm:p-7"
              >
                <h2 className="text-lg font-bold text-ink">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {s.body}
                </p>
              </section>
            ))}
          </div>

          <p className="mt-8 text-xs text-muted">
            Contact : {CLINIC.email} ·{" "}
            <Link
              href="/contact"
              className="font-semibold text-teal-dark underline underline-offset-4"
            >
              Page contact
            </Link>
          </p>
        </div>
      </main>
      <ClinicFooter />
    </>
  );
}
