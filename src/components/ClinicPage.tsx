"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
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
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { AppointmentBooking } from "@/components/AppointmentBooking";

export function ClinicPage() {
  const [specFilter, setSpecFilter] = useState<SpecialtyCategory>("all");
  const [selectedSpec, setSelectedSpec] = useState<Specialty | null>(null);
  const [preselectedMotif, setPreselectedMotif] = useState<string | undefined>();
  const [faqCat, setFaqCat] = useState<(typeof FAQ_CATEGORIES)[number]>("Toutes");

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

      <main id="contenu-principal" className="pt-20">
        {/* ══════════════════════════════════════════════
            HERO — Blanc pur, bleu glacial & sarcelle doux
           ══════════════════════════════════════════════ */}
        <section className="relative overflow-hidden border-b border-ink/[0.06] bg-gradient-to-b from-canvas via-ice/65 to-canvas py-16 sm:py-24">
          <div
            aria-hidden="true"
            className="medical-grid pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(77,182,190,0.22) 0%, rgba(255,255,255,0) 72%)",
            }}
          />

          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-canvas px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-teal-dark shadow-2xs"
              >
                <span className="h-2 w-2 rounded-full bg-teal pulse-teal" />
                Ouvert · {CLINIC.city}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="mt-6 text-[clamp(2.3rem,5.6vw,4.2rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink"
              >
                Des soins dentaires{" "}
                <span className="text-teal-gradient">doux, clairs</span> et
                rassurants.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-ink-soft"
              >
                Prévention, esthétique, orthodontie, implants et urgences le
                jour même. Réservez votre créneau en ligne en moins d&apos;une
                minute, sans stress et avec des tarifs expliqués avant chaque
                soin.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#rendez-vous"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-teal px-7 text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(14,124,134,0.75)] transition-all hover:-translate-y-0.5 hover:bg-teal-dark"
                >
                  <Calendar className="h-4 w-4" />
                  Prendre rendez-vous
                </a>
                <a
                  href="#urgence"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-urgent/25 bg-urgent-bg px-6 text-[15px] font-semibold text-urgent transition-colors hover:bg-urgent hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  Urgence dentaire
                </a>
              </motion.div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                {[
                  "Stérilisation certifiée classe B",
                  "Devis clair avant tout soin",
                  "Accueil enfants dès 3 ans",
                ].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-teal" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Carte d'accueil visuelle & apaisante (photo réelle de la salle + prochain créneau) */}
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="overflow-hidden rounded-3xl border border-teal/15 bg-canvas shadow-[0_24px_60px_-30px_rgba(14,124,134,0.28)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ice">
                <Image
                  src="/images/hero-cabinet.jpg"
                  alt="Salle de soin lumineuse du cabinet Azur Dentaire en blanc pur et sarcelle doux"
                  fill
                  priority
                  sizes="(max-width: 1024px) 95vw, 480px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between text-white">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
                      Prochain créneau libre
                    </p>
                    <p className="text-lg font-semibold leading-tight">
                      Aujourd&apos;hui · 14:00
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
                    <Sparkles className="h-5 w-5" />
                  </span>
                </div>
              </div>

              <div className="space-y-3 p-5 text-sm">
                <div className="flex items-start gap-3 rounded-2xl bg-ice p-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <div>
                    <p className="font-semibold text-ink">Horaires</p>
                    <p className="text-xs text-muted">
                      {CLINIC.hoursWeek} · {CLINIC.hoursSat}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-urgent-bg p-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-urgent" />
                  <p className="text-xs leading-relaxed text-ink-soft">
                    <strong className="text-urgent">Douleur aiguë ?</strong>{" "}
                    Créneaux prioritaires chaque jour au{" "}
                    <strong className="font-mono">{CLINIC.phone}</strong>.
                  </p>
                </div>

                <a
                  href="#rendez-vous"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-teal/25 bg-teal-tint text-sm font-semibold text-teal-dark transition-colors hover:bg-teal hover:text-white"
                >
                  Réserver ce créneau
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            CHIFFRES CLÉS (Compteurs animés)
           ══════════════════════════════════════════════ */}
        <section className="border-b border-ink/[0.06] bg-ice">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-ink/[0.06] lg:grid-cols-4">
            {KEY_STATS.map((stat) => (
              <div key={stat.label} className="bg-ice px-5 py-8 text-center">
                <p className="text-3xl font-bold tracking-tight text-teal-dark sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            01 — SPÉCIALITÉS & SOINS
           ══════════════════════════════════════════════ */}
        <section
          id="specialites"
          className="scroll-mt-24 border-b border-ink/[0.06] bg-canvas py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                  01 / Spécialités
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
                  Tous vos soins dentaires,{" "}
                  <span className="text-teal-gradient">au même endroit.</span>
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
                          : "border border-ink/10 bg-ice/60 text-ink-soft hover:border-teal/40 hover:text-teal-dark"
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSpecs.map((spec) => (
                <motion.article
                  layout
                  key={spec.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35 }}
                  className="group flex flex-col justify-between rounded-3xl border border-ink/[0.08] bg-ice/45 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/35 hover:bg-canvas hover:shadow-[0_18px_40px_-24px_rgba(14,124,134,0.28)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-ice-deep px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-dark">
                        {spec.index} · {spec.categoryLabel}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {spec.duration}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                      {spec.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {spec.short}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-ink/[0.07] pt-4">
                    <span className="text-sm font-semibold text-teal-dark">
                      {spec.priceFrom}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedSpec(spec)}
                      className="link-underline inline-flex items-center gap-1 text-sm font-medium text-ink"
                    >
                      Voir le détail
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            GALERIE HUMAINE & CADRE APAISANT
           ══════════════════════════════════════════════ */}
        <section className="border-b border-ink/[0.06] bg-canvas py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                  Ambiance & écoute
                </p>
                <h2 className="mt-2.5 text-[clamp(1.75rem,3.6vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
                  Un cabinet pensé pour vous{" "}
                  <span className="text-teal-gradient">mettre à l&apos;aise.</span>
                </h2>
              </div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                Photos d&apos;illustration
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
              <motion.figure
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45 }}
                className="group relative overflow-hidden rounded-3xl border border-ink/[0.08] bg-ice"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/soin-consultation.jpg"
                    alt="Dentiste à l'écoute expliquant le soin à une patiente souriante"
                    fill
                    sizes="(max-width: 1024px) 95vw, 720px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 px-5 py-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Explications claires avant chaque geste
                    </p>
                    <p className="text-xs text-muted">
                      Nous prenons le temps de répondre à toutes vos questions.
                    </p>
                  </div>
                </figcaption>
              </motion.figure>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                <motion.figure
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="group relative overflow-hidden rounded-3xl border border-ink/[0.08] bg-ice"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src="/images/espace-attente.jpg"
                      alt="Salon d'attente apaisant aux tons blanc pur, bois clair et sarcelle doux"
                      fill
                      sizes="(max-width: 1024px) 95vw, 420px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-medium text-ink">
                    Un espace d&apos;attente calme et lumineux
                  </figcaption>
                </motion.figure>

                <motion.figure
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: 0.14 }}
                  className="group relative overflow-hidden rounded-3xl border border-ink/[0.08] bg-ice"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src="/images/sourire-patient.jpg"
                      alt="Portrait lumineux d'une patiente affichant un sourire sain et naturel"
                      fill
                      sizes="(max-width: 1024px) 95vw, 420px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-medium text-ink">
                    Un sourire naturel et durable
                  </figcaption>
                </motion.figure>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            02 — PRISE DE RENDEZ-VOUS EN LIGNE
           ══════════════════════════════════════════════ */}
        <section
          id="rendez-vous"
          className="scroll-mt-24 border-b border-ink/[0.06] bg-ice/75 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                02 / Rendez-vous en ligne
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
                Réservez votre créneau{" "}
                <span className="text-teal-gradient">en 3 étapes.</span>
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">
                Choisissez le motif de consultation, le praticien et l&apos;heure
                qui vous convient. Aucun paiement requis pour réserver.
              </p>
            </div>

            <AppointmentBooking preselectedMotif={preselectedMotif} />
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            03 — ÉQUIPE MÉDICALE
           ══════════════════════════════════════════════ */}
        <section
          id="equipe"
          className="scroll-mt-24 border-b border-ink/[0.06] bg-canvas py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                03 / Votre équipe
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink">
                Des praticiens à l&apos;écoute,{" "}
                <span className="text-teal-gradient">jamais pressés.</span>
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {DOCTORS.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-3xl border border-ink/[0.08] bg-ice/45 p-6"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${doc.accent} text-xl font-bold text-white shadow-sm`}
                  >
                    {doc.initials}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-ink">
                    {doc.name}
                  </h3>
                  <p className="text-sm font-medium text-teal-dark">
                    {doc.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {doc.focus}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-ink/[0.07] pt-4 font-mono text-[11px] text-muted">
                    <span>{doc.experience}</span>
                    <span>·</span>
                    <span>{doc.languages}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            04 — URGENCE & LOCALISATION RAPIDE
           ══════════════════════════════════════════════ */}
        <section
          id="urgence"
          className="scroll-mt-24 border-b border-ink/[0.06] bg-ice/60 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Carte urgence avec contour lumineux animé (Atelier d'animations) */}
              <div className="urgent-rim flex flex-col justify-between rounded-3xl p-6 sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-urgent/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-urgent">
                    <span className="h-2 w-2 rounded-full bg-urgent pulse-urgent" />
                    Urgences 7j/7
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    Une douleur soudaine ? Ne restez pas sans solution.
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                    Nous accueillons en priorité les urgences dentaires pour
                    soulager la douleur rapidement et protéger votre dent.
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-ink-soft">
                    {URGENCY_SIGNS.map((sign) => (
                      <li key={sign} className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-urgent" />
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={`tel:+${CLINIC.phoneRaw}`}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-urgent px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <Phone className="h-4 w-4" />
                    Appeler · {CLINIC.phone}
                  </a>
                  <a
                    href={`https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(
                      "Bonjour Azur Dentaire, j'ai une urgence dentaire et je souhaite être rappelé rapidement."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-urgent/30 bg-canvas px-5 text-sm font-semibold text-urgent hover:bg-urgent-bg"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp prioritaire
                  </a>
                </div>
              </div>

              {/* Localisation & accès */}
              <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-ink/[0.08] bg-canvas p-6 sm:p-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal">
                    04 / Accès & Horaires
                  </span>
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink">
                    Nous trouver facilement
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {CLINIC.address} · Parking privé gratuit devant la clinique.
                  </p>

                  {/* Plan d'accès schématique épuré */}
                  <div className="medical-grid relative mt-5 flex h-44 flex-col items-center justify-center overflow-hidden rounded-2xl border border-teal/15 bg-ice">
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-canvas/90 shadow-2xs"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-1/3 w-3 bg-canvas/90 shadow-2xs"
                    />
                    <div className="relative z-10 flex flex-col items-center">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal text-white shadow-lg pulse-teal">
                        <MapPin className="h-6 w-6" />
                      </span>
                      <span className="mt-2 rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink shadow-sm">
                        {CLINIC.name} · Haie Vive
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.08] pt-4 text-sm">
                  <div className="text-muted">
                    <p>{CLINIC.hoursWeek}</p>
                    <p>{CLINIC.hoursSat}</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Haie+Vive+Cotonou"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark"
                  >
                    <Navigation className="h-4 w-4" />
                    Itinéraire
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════
            05 — FAQ RASSURANTE
           ══════════════════════════════════════════════ */}
        <section id="faq" className="scroll-mt-24 bg-canvas py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
                  05 / FAQ
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
                  Vos questions,{" "}
                  <span className="text-teal-gradient">nos réponses claires.</span>
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  Parce qu&apos;une visite réussie commence par une information
                  simple et transparente.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {FAQ_CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setFaqCat(c)}
                      className={`min-h-[38px] rounded-full px-3.5 text-xs font-medium transition-colors ${
                        faqCat === c
                          ? "bg-teal text-white"
                          : "border border-ink/10 bg-ice/70 text-ink-soft hover:border-teal/35"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-ink/[0.08] rounded-3xl border border-ink/[0.08] bg-ice/45 px-5 sm:px-7">
                {filteredFaq.map((item) => (
                  <details key={item.num} className="faq-item group py-5">
                    <summary className="flex min-h-[44px] items-center justify-between gap-4 text-left">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-teal">
                          {item.num}
                        </span>
                        <span className="text-[15.5px] font-semibold text-ink group-hover:text-teal-dark">
                          {item.question}
                        </span>
                      </div>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-canvas text-ink transition-transform duration-300 group-open:rotate-45 group-open:border-teal group-open:bg-teal group-open:text-white">
                        <Plus className="h-4 w-4" />
                      </span>
                    </summary>
                    <p className="mt-3 pl-7 text-sm leading-relaxed text-ink-soft">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer sobre */}
      <footer className="border-t border-ink/[0.08] bg-ice py-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-[15px] font-semibold text-ink">
              {CLINIC.name} — {CLINIC.subtitle}
            </p>
            <p className="mt-1 text-xs text-muted">
              {CLINIC.address} · {CLINIC.phone} · {CLINIC.email}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted ring-1 ring-ink/[0.07]">
              <ShieldCheck className="h-3 w-3 text-teal" />
              {CLINIC.demoNote}
            </p>
          </div>
          <p className="text-xs text-muted">
            © 2026 {CLINIC.name} · Conçu par GABF GRAPHIKA
          </p>
        </div>
      </footer>

      {/* Bouton flottant RDV / WhatsApp */}
      <a
        href="#rendez-vous"
        className="fixed right-5 bottom-5 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-teal px-5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(14,124,134,0.75)] transition-transform hover:-translate-y-0.5 hover:bg-teal-dark"
      >
        <Calendar className="h-4 w-4" />
        <span className="hidden sm:inline">Prendre RDV</span>
      </a>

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
                  <p className="font-medium text-ink">{selectedSpec.comfort}</p>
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
