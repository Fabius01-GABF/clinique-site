import Link from "next/link";
import { ArrowRight, Calendar, Check, Clock, ShieldCheck } from "lucide-react";
import { SPECIALTIES } from "@/lib/clinic-data";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";
import { ScrubRevealText } from "@/components/ScrubRevealText";

export const metadata = {
  title: "Nos soins & tarifs | Azur Dentaire",
  description:
    "Découvrez tous nos soins dentaires : bilan & détartrage, esthétique, implantologie, orthodontie, pédodontie et urgences.",
};

const MOTIF_MAP: Record<string, string> = {
  "bilan-detartrage": "bilan",
  blanchiment: "blanchiment",
  implants: "implant",
  orthodontie: "ortho",
  pedodontie: "enfant",
  "soins-urgences": "urgence",
};

export default function SoinsPage() {
  return (
    <>
      <ClinicHeader />
      <main id="contenu-principal" className="min-h-screen bg-transparent pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Guide des soins
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
              Des traitements clairs,{" "}
              <span className="font-serif-editorial text-[1.14em] font-normal text-teal">sans surprise.</span>
            </h1>
            <ScrubRevealText
              text="Chaque soin est expliqué étape par étape avant de commencer, avec un devis transparent et des techniques pensées pour votre confort."
              accentWords={["expliqué", "transparent", "confort"]}
              className="mt-5 text-[18px] font-medium leading-[1.45] sm:text-[21px]"
            />
          </div>

          <div className="mt-12 space-y-6">
            {SPECIALTIES.map((spec) => (
              <article
                key={spec.id}
                id={spec.id}
                className="grid scroll-mt-28 gap-6 rounded-3xl border border-ink/[0.08] bg-ice/45 p-6 transition-shadow hover:shadow-[0_18px_42px_-26px_rgba(21,96,212,0.22)] lg:grid-cols-[1.1fr_0.9fr] lg:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-teal-tint px-3 py-1 font-mono text-[11px] font-semibold text-teal-dark">
                      {spec.index} · {spec.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-3 py-1 font-mono text-[11px] text-muted ring-1 ring-ink/[0.06]">
                      <Clock className="h-3 w-3 text-teal" />
                      {spec.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-3 py-1 font-mono text-[11px] text-teal-dark ring-1 ring-teal/15">
                      <ShieldCheck className="h-3 w-3" />
                      {spec.comfort}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink">
                    {spec.name}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
                    {spec.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        Tarif indicatif
                      </p>
                      <p className="text-xl font-bold text-teal-dark">
                        {spec.priceFrom}
                      </p>
                    </div>
                    <Link
                      href={`/rendez-vous?motif=${MOTIF_MAP[spec.id] ?? "bilan"}`}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-teal px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
                    >
                      <Calendar className="h-4 w-4" />
                      Réserver ce soin
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl border border-ink/[0.06] bg-canvas p-5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                    Déroulement de la séance
                  </h3>
                  <ol className="mt-4 space-y-3">
                    {spec.steps.map((step, i) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm text-ink-soft"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-tint font-mono text-[11px] font-semibold text-teal-dark">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl border border-teal/20 bg-gradient-to-r from-ice via-teal-tint to-canvas p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-2xl font-bold text-ink">
                Vous hésitez sur le soin adapté ?
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                Prenez un premier bilan complet — nous établissons ensemble les
                priorités.
              </p>
            </div>
            <Link
              href="/rendez-vous?motif=bilan"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white hover:bg-teal-dark"
            >
              Prendre un bilan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-8 flex items-center gap-2 text-xs text-muted">
            <Check className="h-3.5 w-3.5 text-teal" />
            Tous les tarifs affichés sont indicatifs (projet de démonstration)
            et confirmés par devis avant tout soin.
          </p>
        </div>
      </main>
      <ClinicFooter />
    </>
  );
}
