import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { DOCTORS } from "@/lib/clinic-data";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";
import { ScrubRevealText } from "@/components/ScrubRevealText";

export const metadata = {
  title: "Notre équipe & hygiène | Azur Dentaire",
  description:
    "Rencontrez les praticiens d'Azur Dentaire et découvrez notre protocole strict de stérilisation Classe B.",
};

const HYGIENE_STEPS = [
  {
    num: "01",
    title: "Décontamination immédiate",
    desc: "Chaque instrument utilisé est immergé dans une solution désinfectante certifiée dès la fin de la séance.",
  },
  {
    num: "02",
    title: "Nettoyage ultrasons",
    desc: "Un bain à ultrasons élimine les résidus microscopiques avant un rinçage et un séchage contrôlé.",
  },
  {
    num: "03",
    title: "Mise sous sachet individuel",
    desc: "Les instruments sont scellés en sachets stériles avec indicateur de stérilisation traçable.",
  },
  {
    num: "04",
    title: "Autoclave Classe B",
    desc: "Cycle de stérilisation haute pression entre chaque patient, conforme aux exigences hospitalières.",
  },
];

export default function EquipePage() {
  return (
    <>
      <ClinicHeader />
      <main id="contenu-principal" className="min-h-screen bg-transparent pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Équipe & valeurs
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
              Une équipe humaine,{" "}
              <span className="font-serif-editorial text-[1.14em] font-normal text-teal">exigeante et douce.</span>
            </h1>
            <ScrubRevealText
              text="Nous combinons expertise clinique moderne et écoute réelle pour transformer chaque visite chez le dentiste en moment serein."
              accentWords={["expertise", "écoute", "serein"]}
              className="mt-5 text-[18px] font-medium leading-[1.45] sm:text-[21px]"
            />
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-ink/[0.08] bg-ice/50 transition-shadow hover:shadow-[0_18px_44px_-24px_rgba(21,96,212,0.26)]"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ice">
                    <Image
                      src={doc.photo}
                      alt={`Portrait de ${doc.name}`}
                      fill
                      sizes="(max-width: 768px) 95vw, 360px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 pb-0">
                    <h2 className="text-xl font-bold text-ink">
                      {doc.name}
                    </h2>
                    <p className="text-sm font-medium text-teal-dark">
                      {doc.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {doc.focus}
                    </p>
                  </div>
                </div>

                <div className="m-7 mt-6 space-y-2 border-t border-ink/[0.08] pt-4 font-mono text-[11px] text-muted">
                  <p>{doc.experience}</p>
                  <p>Langues : {doc.languages}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Portrait de groupe + laboratoire */}
          <div className="mt-16 grid gap-5 md:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-ink/[0.08] bg-ice">
              <Image
                src="/images/equipe-medecins.jpg"
                alt="Équipe de praticiens Azur Dentaire"
                fill
                sizes="(max-width: 768px) 95vw, 560px"
                className="object-cover object-top"
              />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-ink/[0.08] bg-ice">
              <Image
                src="/images/sterilisation-lab.jpg"
                alt="Salle de stérilisation et autoclave Classe B"
                fill
                sizes="(max-width: 768px) 95vw, 560px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Protocole hygiène */}
          <section className="mt-20">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-tint px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-dark">
                <ShieldCheck className="h-3.5 w-3.5" />
                Hygiène certifiée
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink">
                Notre protocole de stérilisation en 4 étapes
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HYGIENE_STEPS.map((s) => (
                <div
                  key={s.num}
                  className="rounded-3xl border border-ink/[0.08] bg-canvas p-6"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal-tint font-mono text-xs font-semibold text-teal-dark">
                    {s.num}
                  </span>
                  <h3 className="mt-4 text-[16px] font-semibold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-teal/20 bg-ice p-7">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-teal" />
              <p className="font-semibold text-ink">
                Envie de découvrir le cabinet ?
              </p>
            </div>
            <Link
              href="/rendez-vous"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white hover:bg-teal-dark"
            >
              Prendre rendez-vous
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <ClinicFooter />
    </>
  );
}
