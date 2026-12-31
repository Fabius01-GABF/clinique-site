"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const FEARS = [
  {
    num: "01",
    fear: "La piqûre",
    reply:
      "Gel pré-anesthésiant avant chaque geste et anesthésie progressive : vous gardez la main pour faire une pause à tout moment.",
  },
  {
    num: "02",
    fear: "La facture",
    reply:
      "Devis clair et validé avec vous avant de commencer. Aucun acte surprise, paiement espèces, carte ou Mobile Money.",
  },
  {
    num: "03",
    fear: "L'hygiène",
    reply:
      "Instruments sous sachets individuels stérilisés en autoclave Classe B entre chaque patient, sans exception.",
  },
  {
    num: "04",
    fear: "Le jugement",
    reply:
      "Que vous ne soyez pas venu depuis 1 an ou 10 ans, vous êtes accueilli avec bienveillance et sans reproche.",
  },
];

export function FearListSection() {
  return (
    <section
      id="rassurance"
      className="scroll-mt-24 border-b border-ink/[0.08] bg-ice/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Confort &amp; confiance
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,3.1rem)] font-bold leading-[1.05] tracking-[-0.035em] text-ink">
              Vous hésitez ?{" "}
              <span className="font-serif-editorial text-[1.15em] font-normal text-teal">
                On vous comprend.
              </span>
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-teal/20 bg-teal-tint px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-teal-dark sm:self-auto">
            Zéro stress · Zéro jugement
          </span>
        </div>

        <div className="mt-10 divide-y divide-ink/[0.1] border-y border-ink/[0.1]">
          {FEARS.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group grid items-center gap-4 py-6 transition-colors hover:bg-canvas/70 sm:grid-cols-[56px_220px_36px_1fr_32px] sm:px-3"
            >
              <span className="font-mono text-xs font-semibold tabular-nums text-teal">
                {item.num}
              </span>
              <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {item.fear}
              </h3>
              <ArrowRight
                aria-hidden="true"
                className="hidden h-5 w-5 text-teal transition-transform group-hover:translate-x-1 sm:block"
              />
              <p className="text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                {item.reply}
              </p>
              <CheckCircle2
                aria-hidden="true"
                className="hidden h-5 w-5 justify-self-end text-teal sm:block"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
