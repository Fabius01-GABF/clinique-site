"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, Clock, X } from "lucide-react";
import { useState } from "react";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";

interface Article {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  reviewer: string;
  date: string;
  tips: string[];
}

const ARTICLES: Article[] = [
  {
    id: "bien-se-brosser",
    tag: "Prévention",
    readTime: "3 min",
    title: "Bien se brosser les dents",
    excerpt:
      "La bonne méthode, la durée idéale et la pression douce qui protègent vos gencives jour après jour.",
    author: "Dr Amivi Dossou",
    reviewer: "Équipe Azur Dentaire",
    date: "Décembre 2026",
    tips: [
      "Brossez-vous les dents 2 fois par jour pendant 2 minutes complètes.",
      "Privilégiez une brosse à poils souples pour préserver l'émail et les gencives.",
      "Effectuez des mouvements doux de la gencive vers la dent (du rose vers le blanc).",
      "Pensez au fil dentaire ou aux brossettes une fois par jour, idéalement le soir.",
    ],
  },
  {
    id: "premiere-visite-enfant",
    tag: "Enfants",
    readTime: "4 min",
    title: "La première visite de votre enfant",
    excerpt:
      "Comment préparer un premier rendez-vous tout en douceur pour qu'il grandisse sans peur du dentiste.",
    author: "Dr Nadine Agossou",
    reviewer: "Dr Amivi Dossou",
    date: "Décembre 2026",
    tips: [
      "Une visite de découverte est recommandée dès 3 ans, même sans douleur.",
      "Évitez les mots inquiétants (« piqûre », « mal », « fraise ») avant la séance.",
      "Parlez simplement de « compter les dents » et de découvrir le fauteuil.",
      "Un rendez-vous court en début de journée favorise un moment détendu.",
    ],
  },
  {
    id: "pourquoi-detartrage",
    tag: "Hygiène",
    readTime: "3 min",
    title: "Pourquoi faire un détartrage régulier ?",
    excerpt:
      "Même avec un bon brossage, le tartre finit par se former. Voici pourquoi l'enlever prévient bien des soins.",
    author: "Dr Amivi Dossou",
    reviewer: "Dr Kofi Mensah",
    date: "Décembre 2026",
    tips: [
      "Le tartre est de la plaque dentaire durcie que la brosse ne peut plus retirer.",
      "Il favorise les saignements, la sensibilité des gencives et la mauvaise haleine.",
      "Un détartrage ultrasons doux une à deux fois par an protège durablement vos dents.",
      "Profitez-en pour faire un bilan visuel complet et anticiper les petites caries.",
    ],
  },
  {
    id: "vaincre-peur",
    tag: "Confort",
    readTime: "4 min",
    title: "Vaincre la peur du dentiste",
    excerpt:
      "Des astuces concrètes et notre approche bienveillante pour revenir consulter sereinement.",
    author: "Dr Amivi Dossou",
    reviewer: "Équipe Azur Dentaire",
    date: "Décembre 2026",
    tips: [
      "Signalez votre appréhension dès la prise de rendez-vous : nous prévoyons plus de temps.",
      "Convenez d'un signe de la main avec votre praticien pour faire une pause instantanée.",
      "Demandez une explication simple avant chaque geste pour éviter toute surprise.",
      "Commencez par un simple bilan sans soin technique pour reprendre confiance.",
    ],
  },
  {
    id: "avant-rendez-vous",
    tag: "Pratique",
    readTime: "2 min",
    title: "Que faire avant un rendez-vous ?",
    excerpt:
      "Les petits réflexes simples qui rendent votre visite fluide et agréable dès votre arrivée.",
    author: "Accueil Azur Dentaire",
    reviewer: "Dr Kofi Mensah",
    date: "Décembre 2026",
    tips: [
      "Apportez votre pièce d'identité, ordonnances en cours et radios récentes si vous en avez.",
      "Arrivez 5 à 10 minutes avant l'heure prévue pour un accueil calme.",
      "Mangez normalement avant une consultation standard ou une anesthésie locale.",
      "Prévenez le cabinet au moins 24 h à l'avance en cas d'imprévu.",
    ],
  },
];

export default function ConseilsPage() {
  const [selected, setSelected] = useState<Article | null>(null);

  return (
    <>
      <ClinicHeader />
      <main id="contenu-principal" className="min-h-screen bg-transparent pt-28 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Conseils &amp; prévention
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.04em] text-ink">
              Des guides clairs pour{" "}
              <span className="font-serif-editorial font-normal text-teal">
                prendre soin
              </span>{" "}
              de vos dents.
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
              Articles pédagogiques rédigés en langage simple, relus par nos
              praticiens. Ces conseils ne remplacent pas une consultation.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((art) => (
              <article
                key={art.id}
                className="flex flex-col justify-between rounded-[2rem] border border-ink/[0.08] bg-ice/55 p-6 transition-all hover:border-teal/35 hover:bg-canvas hover:shadow-[0_18px_46px_-28px_rgba(21,96,212,0.24)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-teal-tint px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-dark">
                      {art.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
                      <Clock className="h-3 w-3" />
                      {art.readTime}
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-bold leading-snug text-ink">
                    {art.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {art.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-ink/[0.08] pt-4">
                  <p className="font-mono text-[10px] text-muted">
                    {art.author} · Relu : {art.reviewer}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelected(art)}
                    className="mt-3 inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-teal hover:text-teal-dark"
                  >
                    <BookOpen className="h-4 w-4" />
                    Lire le guide
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <ClinicFooter />

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[2rem] border border-ink/10 bg-canvas p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-teal">
                    {selected.tag} · {selected.readTime} de lecture
                  </span>
                  <h2 className="mt-1.5 text-2xl font-bold text-ink">
                    {selected.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Fermer l'article"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 text-ink hover:bg-ice"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {selected.excerpt}
              </p>

              <ul className="mt-5 space-y-3 rounded-2xl bg-ice/75 p-5">
                {selected.tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 font-mono text-[10px] text-muted">
                Auteur : {selected.author} · Relecteur : {selected.reviewer} ·{" "}
                {selected.date}
              </p>

              <Link
                href="/rendez-vous"
                className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-teal text-sm font-semibold text-white hover:bg-teal-dark"
              >
                Poser une question lors d&apos;un bilan
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
