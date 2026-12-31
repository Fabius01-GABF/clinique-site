import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Hand,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";
import { ScrubRevealText } from "@/components/ScrubRevealText";

export const metadata = {
  title: "Première visite | Azur Dentaire",
  description:
    "Découvrez le déroulement simple et rassurant de votre première visite chez Azur Dentaire et la liste des documents utiles à apporter.",
};

const STEPS = [
  {
    num: "01",
    title: "Vous racontez votre besoin et vos craintes",
    desc: "Nous prenons le temps de vous écouter sans jugement, même si vous n'avez pas consulté depuis plusieurs années.",
  },
  {
    num: "02",
    title: "Nous examinons et expliquons simplement",
    desc: "Chaque observation est traduite en mots clairs, sans jargon médical intimidant, avec radiographie uniquement si utile.",
  },
  {
    num: "03",
    title: "Vous recevez un plan de soins et un devis",
    desc: "Priorités, durée estimée et tarifs transparents : vous savez exactement à quoi vous attendre avant tout acte.",
  },
  {
    num: "04",
    title: "Vous décidez avant tout traitement",
    desc: "Rien n'est lancé sans votre accord. Vous avancez à votre rythme, en toute confiance.",
  },
];

const CHECKLIST = [
  "Pièce d'identité",
  "Ordonnances récentes",
  "Liste de vos traitements en cours",
  "Radios dentaires récentes (si vous en avez)",
  "Carte ou attestation d'assurance",
];

export default function PremiereVisitePage() {
  return (
    <>
      <ClinicHeader />
      <main id="contenu-principal" className="min-h-screen bg-transparent pt-28 pb-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Première visite
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.04em] text-ink">
              Des soins expliqués,{" "}
              <span className="font-serif-editorial font-normal text-teal">
                à votre rythme.
              </span>
            </h1>
            <ScrubRevealText
              text="Votre premier rendez-vous dure 30 à 45 minutes. Son unique objectif : faire le point en douceur et vous rassurer avant tout soin."
              accentWords={["douceur", "rassurer"]}
              className="mt-5 text-[18px] font-medium leading-[1.45] sm:text-[21px]"
            />
          </div>

          {/* 4 étapes numérotées style DENTAX */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {STEPS.map((s) => (
              <div
                key={s.num}
                className="ice-mesh-card relative overflow-hidden rounded-[2rem] border border-ink/[0.08] p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 right-4 select-none text-[5.5rem] font-bold leading-none tracking-[-0.06em] text-teal/[0.09]"
                >
                  {s.num}
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal-tint font-mono text-xs font-semibold text-teal-dark">
                  {s.num}
                </span>
                <h2 className="mt-4 text-xl font-bold tracking-tight text-ink">
                  {s.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          {/* À apporter + Patients anxieux */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-ink/[0.08] bg-canvas p-7 shadow-[0_18px_46px_-30px_rgba(21,96,212,0.2)]">
              <div className="flex items-center gap-2.5 text-teal-dark">
                <ClipboardList className="h-5 w-5" />
                <h2 className="text-lg font-bold text-ink">
                  À apporter le jour J
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-ink-soft"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="teal-mesh-card flex flex-col justify-between rounded-[2rem] p-7 text-white shadow-[0_24px_54px_-28px_rgba(21,96,212,0.55)]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] backdrop-blur-sm">
                  <HeartHandshake className="h-3.5 w-3.5" />
                  Patients anxieux
                </div>
                <h2 className="mt-4 text-2xl font-bold tracking-tight">
                  Vous gardez toujours le contrôle.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Dès l&apos;accueil, signalez-nous votre appréhension. Nous
                  convenons d&apos;un simple signe de la main pour interrompre
                  un soin à tout moment, sans question ni jugement.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-3 text-xs backdrop-blur-sm">
                <Hand className="h-4 w-4 shrink-0 text-white" />
                <span>Signe de la main = pause immédiate garantie.</span>
              </div>
            </div>
          </div>

          {/* Note éthique & CTA */}
          <div className="mt-10 flex flex-col justify-between gap-4 rounded-3xl border border-ink/[0.08] bg-ice/75 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
              <p className="text-sm text-ink-soft">
                Pour une douleur aiguë ou un traumatisme, rendez-vous sur notre
                page dédiée aux{" "}
                <Link
                  href="/urgence"
                  className="font-semibold text-urgent underline underline-offset-4"
                >
                  urgences dentaires
                </Link>
                .
              </p>
            </div>
            <Link
              href="/rendez-vous?motif=bilan"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-teal"
            >
              <Calendar className="h-4 w-4" />
              Réserver ma 1ʳᵉ visite
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <ClinicFooter />
    </>
  );
}
