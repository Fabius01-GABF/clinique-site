import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Lock,
  MessageCircle,
  Phone,
} from "lucide-react";
import { CLINIC } from "@/lib/clinic-data";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";
import { ScrubRevealText } from "@/components/ScrubRevealText";

export const metadata = {
  title: "Offre entreprises & bilans collectifs | Azur Dentaire",
  description:
    "Bilans bucco-dentaires collectifs, ateliers de sensibilisation et devis dédié pour les entreprises et équipes RH à Cotonou.",
};

const OFFERS = [
  "Bilans dentaires individuels planifiés par petits groupes",
  "Ateliers de sensibilisation à l'hygiène bucco-dentaire sur site",
  "Créneaux dédiés aux salariés et à leurs familles",
  "Devis clair et interlocuteur unique pour le service RH",
];

export default function EntreprisesPage() {
  return (
    <>
      <ClinicHeader />
      <main id="contenu-principal" className="min-h-screen bg-transparent pt-28 pb-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Entreprises &amp; RH
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.04em] text-ink">
              Prenez soin du sourire de{" "}
              <span className="font-serif-editorial font-normal text-teal">
                vos équipes.
              </span>
            </h1>
            <ScrubRevealText
              text="Nous accompagnons les entreprises de Cotonou et Abomey-Calavi dans la prévention dentaire avec des bilans collectifs confidentiels."
              accentWords={["prévention", "confidentiels"]}
              className="mt-5 text-[18px] font-medium leading-[1.45] sm:text-[21px]"
            />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] border border-ink/[0.08] bg-ice/65 p-7">
              <Building2 className="h-6 w-6 text-teal" />
              <h2 className="mt-4 text-xl font-bold text-ink">
                Ce qui est inclus
              </h2>
              <ul className="mt-5 space-y-3">
                {OFFERS.map((o) => (
                  <li
                    key={o}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="teal-mesh-card flex flex-col justify-between rounded-[2rem] p-7 text-white shadow-[0_24px_54px_-28px_rgba(21,96,212,0.55)]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] backdrop-blur-sm">
                  <Lock className="h-3.5 w-3.5" />
                  Secret médical garanti
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight">
                  Confidentialité absolue
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Aucun résultat individuel ni donnée médicale n&apos;est jamais
                  transmis à l&apos;employeur. Seules les statistiques globales
                  de participation peuvent être communiquées.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <a
                  href={`https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(
                    "Bonjour Azur Dentaire, je souhaite un devis pour une offre entreprise."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-teal-dark hover:bg-ice"
                >
                  <MessageCircle className="h-4 w-4" />
                  Demander un devis RH
                </a>
                <a
                  href={`tel:+${CLINIC.phoneRaw}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-medium text-white hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" />
                  {CLINIC.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-dark"
            >
              Ou nous écrire via la page contact
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <ClinicFooter />
    </>
  );
}
