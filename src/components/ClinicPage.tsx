"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import {
  CLINIC,
  DOCTORS,
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  KEY_STATS,
  SPECIALTIES,
  SPECIALTY_FILTERS,
  Specialty,
  SpecialtyCategory,
  URGENCY_SIGNS,
} from "@/lib/clinic-data";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { AppointmentBooking } from "@/components/AppointmentBooking";
import { CareManifesto } from "@/components/CareManifesto";
import { SpecialtiesInteractive } from "@/components/SpecialtiesInteractive";
import { Dental3DShowcase } from "@/components/Dental3DShowcase";
import { CinematicReel } from "@/components/CinematicReel";
import { ImplantArchDiagram } from "@/components/ImplantArchDiagram";
import { BeforeAfterShowcase } from "@/components/BeforeAfterShowcase";
import { FearListSection } from "@/components/FearListSection";
import { RippleShowcase } from "@/components/RippleShowcase";
import { FloatingMorphDock } from "@/components/FloatingMorphDock";

const SCOPE_PILLS = [
  "Bilan complet",
  "Détartrage doux",
  "Éclaircissement",
  "Facettes céramique",
  "Implants guidés",
  "Couronnes HD",
  "Aligneurs 3D",
  "Orthodontie adulte",
  "Soins enfants",
  "Scellement sillons",
  "Urgences 7j/7",
  "Radio numérique",
];

const TRUST_PARTNERS = [
  { label: "AUTOCLAVE", sub: "Classe B" },
  { label: "SCANNER 3D", sub: "Sans pâte" },
  { label: "CÉRAMIQUE", sub: "Haute précision" },
  { label: "MTN MOMO", sub: "Paiement accepté" },
  { label: "MOOV MONEY", sub: "Paiement accepté" },
];

export function ClinicPage() {
  const [specFilter, setSpecFilter] = useState<SpecialtyCategory>("all");
  const [selectedSpec, setSelectedSpec] = useState<Specialty | null>(null);
  const [preselectedMotif, setPreselectedMotif] = useState<string | undefined>();
  const [faqCat, setFaqCat] = useState<(typeof FAQ_CATEGORIES)[number]>("Toutes");
  const [openFaq, setOpenFaq] = useState<string | null>("01");
  const [activeDocIdx, setActiveDocIdx] = useState(0);

  const activeDoc = DOCTORS[activeDocIdx];
  const prevDoc = () =>
    setActiveDocIdx((i) => (i - 1 + DOCTORS.length) % DOCTORS.length);
  const nextDoc = () => setActiveDocIdx((i) => (i + 1) % DOCTORS.length);

  const filteredSpecs =
    specFilter === "all"
      ? SPECIALTIES
      : SPECIALTIES.filter((s) => s.category === specFilter);

  const filteredFaq =
    faqCat === "Toutes"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((f) => f.category === faqCat);

  function bookSpecialty(specId: string) {
    const map: Record<string, string> = {
      "bilan-detartrage": "bilan",
      blanchiment: "blanchiment",
      implants: "implant",
      orthodontie: "ortho",
      pedodontie: "enfant",
      "soins-urgences": "urgence",
    };
    setPreselectedMotif(map[specId] ?? "bilan");
    setSelectedSpec(null);
    document
      .getElementById("rendez-vous")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <ClinicHeader />

      <main id="contenu-principal" className="pt-[74px]">
        {/* ══════════════════════════════════════════════
            HERO ÉDITORIAL PLEIN FOND SOURIRE (DENTAX × SMILÉA)
           ══════════════════════════════════════════════ */}
        <section className="relative overflow-x-clip border-b border-ink/[0.08] bg-canvas px-4 pt-4 pb-10 sm:px-8 sm:pt-6 sm:pb-14">
          <div className="relative mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-[2rem] border border-teal/15 bg-[#eef2f8] shadow-[0_32px_70px_-34px_rgba(21,96,212,0.3)] sm:rounded-[2.5rem] lg:min-h-[580px]">
              {/* Photographie de fond : sourire éclatant */}
              <Image
                src="/images/hero-smile-bg.jpg"
                alt="Patiente affichant un sourire naturel et lumineux — Azur Dentaire"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover object-[78%_20%] sm:object-[74%_18%]"
              />

              {/* Voile dégradé platine-blanc à gauche pour un contraste texte impeccable */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(95deg, rgba(244,247,252,0.96) 0%, rgba(244,247,252,0.88) 42%, rgba(244,247,252,0.18) 68%, rgba(21,96,212,0.06) 100%)",
                }}
              />

              {/* Contenu épuré */}
              <div className="relative z-10 flex min-h-[480px] flex-col justify-between p-6 sm:p-10 lg:min-h-[580px] lg:p-12">
                {/* Haut : simple statut discret */}
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-canvas/85 px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-teal pulse-teal" />
                    Ouvert · Créneaux du jour
                  </span>
                </div>

                {/* Centre-gauche : titre net + accroche courte + CTA */}
                <div className="my-10 max-w-xl">
                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-[clamp(2.45rem,5.4vw,4.5rem)] font-bold leading-[1.0] tracking-[-0.045em] text-ink"
                  >
                    Des soins doux.
                    <br />
                    Un sourire{" "}
                    <span className="font-serif-editorial font-normal text-teal">
                      éclatant.
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.08 }}
                    className="mt-4 max-w-md text-[15.5px] leading-relaxed text-ink-soft"
                  >
                    Prévention, esthétique, orthodontie et implantologie 3D dans
                    un cadre calme, avec devis clair avant chaque geste.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.14 }}
                    className="mt-7 flex flex-wrap items-center gap-3"
                  >
                    <a
                      href="#rendez-vous"
                      className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-ink px-7 text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(15,20,28,0.5)] transition-all hover:-translate-y-0.5 hover:bg-teal"
                    >
                      Prendre rendez-vous
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <Link
                      href="/soins"
                      className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-ink/15 bg-canvas/90 px-6 text-[14.5px] font-medium text-ink backdrop-blur-sm transition-colors hover:border-teal hover:text-teal-dark"
                    >
                      Voir les soins
                    </Link>
                  </motion.div>
                </div>

                {/* Bas : 3 KPI minimalistes à gauche + Doctor Slider compact à droite */}
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                  <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-ink/10 pt-4 lg:border-t-0 lg:pt-0">
                    <div>
                      <p className="text-xl font-bold leading-none tracking-tight text-ink">
                        4.9<span className="text-teal">★</span>
                      </p>
                      <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        Avis patients
                      </p>
                    </div>
                    <span className="h-7 w-px bg-ink/10" aria-hidden="true" />
                    <div>
                      <p className="text-xl font-bold leading-none tracking-tight text-ink">
                        4 800+
                      </p>
                      <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        Sourires suivis
                      </p>
                    </div>
                    <span className="h-7 w-px bg-ink/10" aria-hidden="true" />
                    <div>
                      <p className="text-xl font-bold leading-none tracking-tight text-teal-dark">
                        12+ ans
                      </p>
                      <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        D&apos;expérience
                      </p>
                    </div>
                  </div>

                  {/* Carte praticiens façon PedioDent (< 01 — 03 >) */}
                  <div className="w-full max-w-[300px] rounded-2xl border border-white/60 bg-canvas/85 p-3.5 shadow-[0_18px_40px_-24px_rgba(15,20,28,0.28)] backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-[10px] font-semibold text-ink">
                        <button
                          type="button"
                          onClick={prevDoc}
                          aria-label="Praticien précédent"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink transition-colors hover:border-teal hover:text-teal"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums">
                          0{activeDocIdx + 1}
                        </span>
                        <span
                          className="h-px w-6 bg-ink/20"
                          aria-hidden="true"
                        />
                        <span className="tabular-nums text-muted">
                          0{DOCTORS.length}
                        </span>
                        <button
                          type="button"
                          onClick={nextDoc}
                          aria-label="Praticien suivant"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink transition-colors hover:border-teal hover:text-teal"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <Link
                        href="/equipe"
                        className="font-mono text-[10px] uppercase tracking-[0.12em] text-teal-dark hover:underline"
                      >
                        Équipe
                      </Link>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeDoc.id}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 flex items-center gap-3"
                      >
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-teal/15 bg-ice">
                          <Image
                            src={activeDoc.photo}
                            alt={`Portrait de ${activeDoc.name}`}
                            fill
                            sizes="44px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-bold text-ink">
                            {activeDoc.name}
                          </p>
                          <p className="truncate text-[11px] font-medium text-teal-dark">
                            {activeDoc.role}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ruban incliné électrique façon SMILÉA (cobalt DENTAX) */}
        <div
          aria-hidden="true"
          className="relative z-20 -mt-3 overflow-hidden bg-teal py-3 text-white shadow-[0_14px_30px_-14px_rgba(21,96,212,0.55)] -rotate-[0.8deg]"
        >
          <div className="clinic-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-[12px] font-semibold uppercase tracking-[0.2em]">
            {[
              "Prévention",
              "Éclaircissement",
              "Implantologie 3D",
              "Aligneurs transparents",
              "Soins enfants",
              "Urgences 7j/7",
              "Prévention",
              "Éclaircissement",
              "Implantologie 3D",
              "Aligneurs transparents",
              "Soins enfants",
              "Urgences 7j/7",
            ].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
              </span>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════
            BANDEAU KPI HAIRLINE (unitedcarriers.com)
           ══════════════════════════════════════════════ */}
        <section className="border-b border-ink/[0.08] bg-canvas">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-ink/[0.08] lg:grid-cols-4 lg:divide-y-0">
            {KEY_STATS.map((stat) => (
              <div key={stat.label} className="px-6 py-9 sm:py-11">
                <p className="text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-none tracking-[-0.04em] text-ink">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-teal-dark">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            3 CARTES PARCOURS (designjoy.co)
           ══════════════════════════════════════════════ */}
        <section className="border-b border-ink/[0.08] bg-ice/50 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                Comment ça se passe
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4.2vw,3.2rem)] font-bold leading-[1.06] tracking-[-0.035em] text-ink">
                La visite chez le dentiste, comme elle{" "}
                <span className="font-serif-editorial text-[1.15em] font-normal text-teal">
                  aurait toujours dû
                </span>{" "}
                être.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  num: "01",
                  title: "Choisir",
                  desc: "Sélectionnez votre besoin : bilan, détartrage, esthétique, orthodontie, implants ou urgence.",
                  chip: "6 spécialités claires",
                  bg: "ice-mesh-card",
                },
                {
                  num: "02",
                  title: "Réserver",
                  desc: "Choisissez votre praticien et un créneau libre en 1 minute, sans paiement d'avance.",
                  chip: "Confirmation sous 15 min",
                  bg: "teal-mesh-card text-white",
                },
                {
                  num: "03",
                  title: "Sourire",
                  desc: "Un accueil calme, des explications transparentes et un soin doux adapté à votre rythme.",
                  chip: "Suivi personnalisé",
                  bg: "ice-mesh-card",
                },
              ].map((step, idx) => {
                const isDark = idx === 1;
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className={`${step.bg} relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/[0.08] p-7 shadow-[0_14px_38px_-26px_rgba(21,96,212,0.22)]`}
                  >
                    {/* Numéro géant filigrane style DENTAX */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-3 right-4 select-none text-[6.5rem] font-bold leading-none tracking-[-0.06em] ${
                        isDark ? "text-white/15" : "text-teal/[0.09]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
                          isDark
                            ? "bg-white/20 text-white"
                            : "bg-teal-tint text-teal-dark"
                        }`}
                      >
                        {step.num}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] ${
                          isDark
                            ? "bg-ink/70 text-white"
                            : "border border-ink/[0.08] bg-canvas text-muted"
                        }`}
                      >
                        {step.chip}
                      </span>
                    </div>

                    <div className="mt-10">
                      <h3
                        className={`text-2xl font-bold tracking-tight ${
                          isDark ? "text-white" : "text-ink"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isDark ? "text-white/85" : "text-ink-soft"
                        }`}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            GRILLE PARTENAIRES / NORMES À POINTS DE REPÈRE (unitedcarriers.com)
           ══════════════════════════════════════════════ */}
        <section className="border-b border-ink/[0.08] bg-canvas py-12">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Équipements, normes &amp; paiements
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {TRUST_PARTNERS.map((p) => (
                <div
                  key={p.label}
                  className="corner-dot-cell flex h-28 flex-col items-center justify-center bg-canvas px-4 text-center"
                >
                  <p className="font-mono text-xs font-semibold tracking-[0.14em] text-ink">
                    {p.label}
                  </p>
                  <p className="mt-1 text-[11px] text-muted">{p.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            MANIFESTE SCROLL-SCRUBBED + MARQUEE
           ══════════════════════════════════════════════ */}
        <CareManifesto />

        {/* ══════════════════════════════════════════════
            BENTO PHOTOS INCLINÉES + NUAGE DE SOINS (designjoy.co)
           ══════════════════════════════════════════════ */}
        <section className="border-b border-ink/[0.08] bg-ice/45 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Carte gauche : photos inclinées débordantes */}
              <div className="flex flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/[0.08] bg-canvas p-7 shadow-[0_18px_46px_-30px_rgba(21,96,212,0.22)]">
                <div className="relative mb-6 flex h-56 items-center justify-center">
                  <div className="relative h-44 w-56 -translate-x-10 -rotate-6 overflow-hidden rounded-2xl border-2 border-white shadow-lg">
                    <Image
                      src="/images/espace-attente.jpg"
                      alt="Salon d'attente apaisant"
                      fill
                      sizes="240px"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative -ml-24 mt-6 h-48 w-60 rotate-3 overflow-hidden rounded-2xl border-2 border-white shadow-xl">
                    <Image
                      src="/images/soin-consultation.jpg"
                      alt="Consultation attentive"
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-ink">
                    Un cadre humain &amp; apaisant
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Lumière naturelle, écoute sans jugement et accompagnement à
                    chaque étape de votre traitement.
                  </p>
                  <Link
                    href="/equipe"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
                  >
                    Découvrir l&apos;équipe
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Carte droite : nuage de pilules de soins */}
              <div className="flex flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/[0.08] bg-canvas p-7 shadow-[0_18px_46px_-30px_rgba(21,96,212,0.22)]">
                <div className="flex flex-wrap gap-2.5">
                  {SCOPE_PILLS.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-teal/15 bg-ice px-4 py-2 text-sm font-medium text-teal-dark shadow-2xs transition-colors hover:border-teal hover:bg-teal hover:text-white"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <h3 className="text-2xl font-bold tracking-tight text-ink">
                    Prévention, esthétique,{" "}
                    <span className="font-serif-editorial text-[1.15em] font-normal text-teal">
                      chirurgie
                    </span>{" "}
                    &amp; plus.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Des soins complets pour adultes et enfants, encadrés par un
                    protocole de stérilisation Classe B.
                  </p>
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    Photos d&apos;illustration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            BANDEAU SOMBRE TRIO SPÉCIALITÉS (inspiration Dentiva)
           ══════════════════════════════════════════════ */}
        <section className="border-b border-ink/[0.08] bg-canvas px-4 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-white shadow-[0_28px_60px_-30px_rgba(15,20,28,0.55)] sm:rounded-[2.5rem] sm:px-10 sm:py-16">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-teal-soft">
                  Approche clinique complète
                </p>
                <h2 className="mt-3 text-[clamp(1.8rem,4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                  Nous prenons soin de vous, quelle que soit votre{" "}
                  <span className="font-serif-editorial text-[1.15em] font-normal text-teal-soft">
                    spécialité.
                  </span>
                </h2>
              </div>
              <Link
                href="/soins"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-white/20 bg-white/10 px-5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 md:self-auto"
              >
                Tous les soins
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                {
                  src: "/images/soin-checkup.jpg",
                  alt: "Bilan dentaire doux et contrôle de prévention",
                  tag: "01 · Prévention",
                  title: "Bilans & contrôle doux",
                  desc: "Dépistage précis et détartrage ultrasons dans le calme absolu.",
                },
                {
                  src: "/images/soin-consultation.jpg",
                  alt: "Consultation attentive avec une chirurgienne-dentiste",
                  tag: "02 · Écoute",
                  title: "Soins conservateurs",
                  desc: "Chaque étape est expliquée avant le geste, sans jamais brusquer.",
                },
                {
                  src: "/images/scanner-3d.jpg",
                  alt: "Scanner dentaire 3D haute précision sans pâte",
                  tag: "03 · Technologie",
                  title: "Imagerie & scanner 3D",
                  desc: "Empreintes numériques confortables pour implants et aligneurs.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-3 transition-colors hover:border-teal-soft/40 hover:bg-white/[0.07]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 92vw, 340px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-2 pt-4 pb-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal-soft">
                      {card.tag}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/70">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            SCÈNE RIPPLE CONCENTRIQUE (Ripple-Effect.mp4)
           ══════════════════════════════════════════════ */}
        <RippleShowcase />

        {/* ══════════════════════════════════════════════
            AVANT / APRÈS INTERACTIF (SMILÉA × DENTAX)
           ══════════════════════════════════════════════ */}
        <BeforeAfterShowcase />

        {/* ══════════════════════════════════════════════
            SCHÉMA 3D INTERACTIF IMPLANTOLOGIE (Dr Bocharov)
           ══════════════════════════════════════════════ */}
        <ImplantArchDiagram />

        {/* ══════════════════════════════════════════════
            SCÈNE 3D WEBGL INTERACTIVE (Three.js)
           ══════════════════════════════════════════════ */}
        <Dental3DShowcase />

        {/* ══════════════════════════════════════════════
            REEL CINÉMATOGRAPHIQUE PLEIN CADRE
           ══════════════════════════════════════════════ */}
        <CinematicReel />

        {/* ══════════════════════════════════════════════
            01 — SPÉCIALITÉS & SOINS (Index curseur interactif)
           ══════════════════════════════════════════════ */}
        <section
          id="specialites"
          className="scroll-mt-24 border-b border-ink/[0.08] bg-ice/55 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                  01 / Spécialités
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
                  Tous vos soins dentaires,{" "}
                  <span className="font-serif-editorial text-[1.14em] font-normal text-teal">
                    au même endroit.
                  </span>
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filtrer les spécialités"
                className="flex flex-wrap gap-2"
              >
                {SPECIALTY_FILTERS.map((f) => {
                  const active = specFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSpecFilter(f.id)}
                      className={`min-h-[40px] rounded-full px-4 text-[13px] font-medium transition-all ${
                        active
                          ? "bg-teal text-white shadow-xs"
                          : "border border-ink/10 bg-canvas text-ink-soft hover:border-teal/40 hover:text-teal-dark"
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10">
              <SpecialtiesInteractive
                items={filteredSpecs}
                onSelect={(spec) => setSelectedSpec(spec)}
              />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            02 — PRISE DE RENDEZ-VOUS EN LIGNE
           ══════════════════════════════════════════════ */}
        <section
          id="rendez-vous"
          className="scroll-mt-24 border-b border-ink/[0.08] bg-canvas/70 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                02 / Rendez-vous en ligne
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
                Réservez votre créneau{" "}
                <span className="font-serif-editorial text-[1.15em] font-normal text-teal">
                  en 3 étapes.
                </span>
              </h2>
            </div>

            <AppointmentBooking preselectedMotif={preselectedMotif} />
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            03 — ÉQUIPE MÉDICALE
           ══════════════════════════════════════════════ */}
        <section
          id="equipe"
          className="scroll-mt-24 border-b border-ink/[0.08] bg-ice/50 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                03 / Votre équipe
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
                Des praticiens à l&apos;écoute,{" "}
                <span className="font-serif-editorial text-[1.15em] font-normal text-teal">
                  jamais pressés.
                </span>
              </h2>
            </div>

            <div className="relative mt-8 aspect-[16/7] w-full overflow-hidden rounded-3xl border border-ink/[0.08] bg-ice shadow-[0_18px_46px_-28px_rgba(21,96,212,0.22)]">
              <Image
                src="/images/equipe-medecins.jpg"
                alt="Portrait de l'équipe médicale Azur Dentaire"
                fill
                sizes="(max-width: 1200px) 95vw, 1152px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
              />
              <p className="absolute right-5 bottom-4 left-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/90">
                Photo d&apos;illustration · Une équipe complémentaire &amp; bienveillante
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {DOCTORS.map((doc) => (
                <div
                  key={doc.id}
                  className="group overflow-hidden rounded-3xl border border-ink/[0.08] bg-canvas transition-shadow hover:shadow-[0_18px_44px_-24px_rgba(21,96,212,0.28)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ice">
                    <Image
                      src={doc.photo}
                      alt={`Portrait de ${doc.name}`}
                      fill
                      sizes="(max-width: 768px) 95vw, 360px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-ink">
                      {doc.name}
                    </h3>
                    <p className="text-sm font-medium text-teal-dark">
                      {doc.role}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {doc.focus}
                    </p>
                    <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                      {doc.experience} · {doc.languages}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            RASSURANCE / FEAR LIST (SMILÉA)
           ══════════════════════════════════════════════ */}
        <FearListSection />

        {/* ══════════════════════════════════════════════
            04 — FAQ (dot indicator unitedcarriers.com) + CARTE STICKY (designjoy.co)
           ══════════════════════════════════════════════ */}
        <section id="faq" className="scroll-mt-24 bg-canvas/75 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                  04 / F.A.Q
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
                  <span className="font-serif-editorial text-[1.15em] font-normal text-teal">
                    Questions
                  </span>{" "}
                  fréquentes
                </h2>

                <div className="mt-5 flex flex-wrap gap-2">
                  {FAQ_CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setFaqCat(c)}
                      className={`min-h-[38px] rounded-full px-3.5 text-xs font-medium transition-colors ${
                        faqCat === c
                          ? "bg-ink text-white"
                          : "border border-ink/10 bg-ice/70 text-ink-soft hover:border-teal/35"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                {/* Accordéon numéroté à point unique (unitedcarriers.com) */}
                <div className="mt-7 divide-y divide-ink/[0.1] border-y border-ink/[0.1]">
                  {filteredFaq.map((item) => {
                    const isOpen = openFaq === item.num;
                    return (
                      <div key={item.num} className="py-4">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? null : item.num)}
                          className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-mono text-[11px] tabular-nums text-muted">
                              {item.num}
                            </span>
                            <span className="text-[15.5px] font-semibold text-ink">
                              {item.question}
                            </span>
                          </div>
                          <span
                            aria-hidden="true"
                            className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-200 ${
                              isOpen ? "scale-125 bg-teal" : "bg-ink/20"
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.p
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden pl-8 pt-2 text-sm leading-relaxed text-ink-soft"
                            >
                              {item.answer}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Carte sticky urgence / appel inspirée de designjoy.co */}
              <div className="lg:sticky lg:top-24 lg:self-start">
                <div className="teal-mesh-card rounded-[2rem] p-7 text-white shadow-[0_24px_56px_-26px_rgba(21,96,212,0.6)]">
                  <span className="inline-flex items-center gap-2 rounded-full bg-urgent px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-white pulse-urgent" />
                    Urgences 7j/7
                  </span>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight">
                    Une douleur soudaine ou une question ?
                  </h3>
                  <ul className="mt-4 space-y-2 text-xs text-white/90">
                    {URGENCY_SIGNS.map((sign) => (
                      <li key={sign} className="flex items-start gap-2">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ice" />
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`tel:+${CLINIC.phoneRaw}`}
                    className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-canvas text-sm font-semibold text-teal-dark transition-transform hover:-translate-y-0.5"
                  >
                    <Phone className="h-4 w-4" />
                    Appeler · {CLINIC.phone}
                  </a>

                  <a
                    href={`https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(
                      "Bonjour Azur Dentaire, j'ai une urgence ou une question."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 text-sm font-semibold text-white hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp prioritaire
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            BANDEAU PRÉ-FOOTER PREMIUM (DENTAX × SMILÉA)
           ══════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-canvas px-4 py-16 sm:px-8 sm:py-24">
          <div className="radar-rings relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink p-7 text-white shadow-[0_32px_70px_-30px_rgba(15,20,28,0.65)] sm:rounded-[2.5rem] sm:p-12 lg:p-16">
            {/* Halos cobalt doux */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-55 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(106,163,255,0.65) 0%, rgba(21,96,212,0) 70%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(21,96,212,0.85) 0%, rgba(21,96,212,0) 70%)",
              }}
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-teal-soft backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-teal-soft pulse-teal" />
                  Votre première visite
                </span>

                <h2 className="mt-5 text-balance text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.03] tracking-[-0.04em]">
                  Prêt à retrouver un sourire{" "}
                  <span className="font-serif-editorial font-normal text-teal-soft">
                    serein ?
                  </span>
                </h2>

                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/75">
                  Réservez en ligne sans paiement d&apos;avance. Confirmation
                  rapide par téléphone ou WhatsApp, parking privé gratuit devant
                  le cabinet.
                </p>

                <div className="mt-7 flex flex-wrap gap-2.5 text-xs text-white/80">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2">
                    <MapPin className="h-3.5 w-3.5 text-teal-soft" />
                    {CLINIC.address}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 font-mono">
                    <Phone className="h-3.5 w-3.5 text-teal-soft" />
                    {CLINIC.phone}
                  </span>
                </div>
              </div>

              {/* Carte d'actions rapides givrée */}
              <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-xl sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal-soft">
                  Accès rapide
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  <Link
                    href="/rendez-vous"
                    className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-teal px-6 text-[14.5px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(106,163,255,0.55)] transition-all hover:-translate-y-0.5 hover:bg-teal-soft hover:text-ink"
                  >
                    <Calendar className="h-4 w-4" />
                    Prendre rendez-vous
                  </Link>
                  <a
                    href={`https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(
                      "Bonjour Azur Dentaire, je souhaite prendre rendez-vous."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 text-[14px] font-medium text-white transition-colors hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp direct
                  </a>
                  <a
                    href="https://maps.google.com/?q=Haie+Vive+Cotonou"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-transparent px-6 text-[13.5px] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Navigation className="h-4 w-4" />
                    Voir l&apos;itinéraire
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ClinicFooter />

      {/* Dock d'action flottant dépliable (Scene.mp4) */}
      <FloatingMorphDock />

      {/* Modale détail d'une spécialité */}
      <AnimatePresence>
        {selectedSpec && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSpec(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedSpec.name}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-ink/10 bg-canvas p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                    {selectedSpec.index} · {selectedSpec.categoryLabel}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-ink">
                    {selectedSpec.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSpec(null)}
                  aria-label="Fermer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink hover:bg-ice"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                {selectedSpec.description}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-ice p-4 text-sm">
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted">
                    Durée
                  </p>
                  <p className="font-semibold text-ink">
                    {selectedSpec.duration}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted">
                    Tarif indicatif
                  </p>
                  <p className="font-semibold text-teal-dark">
                    {selectedSpec.priceFrom}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="font-mono text-[10px] uppercase text-muted">
                    Confort
                  </p>
                  <p className="inline-flex items-center gap-1.5 font-medium text-ink">
                    <ShieldCheck className="h-4 w-4 text-teal" />
                    {selectedSpec.comfort}
                  </p>
                </div>
              </div>

              <h4 className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Déroulement de la séance
              </h4>
              <ol className="mt-2.5 space-y-2 text-sm text-ink-soft">
                {selectedSpec.steps.map((s, idx) => (
                  <li key={s} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-tint font-mono text-[10px] font-semibold text-teal-dark">
                      {idx + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>

              <button
                type="button"
                onClick={() => bookSpecialty(selectedSpec.id)}
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-teal text-sm font-semibold text-white hover:bg-teal-dark"
              >
                <Calendar className="h-4 w-4" />
                Réserver ce soin
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
