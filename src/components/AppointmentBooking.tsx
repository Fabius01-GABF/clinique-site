"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import {
  BOOKING_DAYS,
  BOOKING_MOTIFS,
  BOOKING_SLOTS,
  CLINIC,
  DOCTORS,
} from "@/lib/clinic-data";

export function AppointmentBooking({
  preselectedMotif,
}: {
  preselectedMotif?: string;
}) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [motifId, setMotifId] = useState(BOOKING_MOTIFS[0].id);
  const [doctorId, setDoctorId] = useState(DOCTORS[0].id);
  const [dayId, setDayId] = useState(BOOKING_DAYS[0].id);
  const [slot, setSlot] = useState("10:00");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedMotif) {
      setMotifId(preselectedMotif);
      setConfirmedRef(null);
      setStep(2);
    }
  }, [preselectedMotif]);

  const motif = BOOKING_MOTIFS.find((m) => m.id === motifId) ?? BOOKING_MOTIFS[0];
  const doctor = DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0];
  const day = BOOKING_DAYS.find((d) => d.id === dayId) ?? BOOKING_DAYS[0];

  function handleConfirm(e: FormEvent) {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmedRef(`AZD-${randomCode}`);
  }

  function resetBooking() {
    setConfirmedRef(null);
    setStep(1);
    setFullName("");
    setPhone("");
    setNotes("");
  }

  const whatsappSummary = `https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(
    [
      `Bonjour ${CLINIC.name}, je confirme ma demande de rendez-vous (${confirmedRef ?? "En ligne"}) :`,
      `• Motif : ${motif.label}`,
      `• Praticien : ${doctor.name}`,
      `• Date : ${day.label} ${day.date} ${day.month} à ${slot}`,
      `• Patient : ${fullName || "Non précisé"} (${phone || "—"})`,
      notes ? `• Note : ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
      {/* Carte principale 3 étapes */}
      <div className="overflow-hidden rounded-3xl border border-ink/[0.08] bg-canvas shadow-[0_20px_50px_-30px_rgba(14,124,134,0.22)]">
        {/* Barre d'étapes */}
        {!confirmedRef && (
          <div className="flex items-center justify-between border-b border-ink/[0.08] bg-ice px-5 py-4 sm:px-7">
            {[
              { n: 1, label: "Motif" },
              { n: 2, label: "Créneau" },
              { n: 3, label: "Coordonnées" },
            ].map((s) => {
              const active = step === s.n;
              const done = step > s.n;
              return (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setStep(s.n as 1 | 2 | 3)}
                  className="flex min-h-[44px] items-center gap-2 text-left"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors ${
                      active
                        ? "bg-teal text-white"
                        : done
                          ? "bg-teal-tint text-teal-dark ring-1 ring-teal/30"
                          : "bg-canvas text-muted ring-1 ring-ink/10"
                    }`}
                  >
                    {done ? "✓" : s.n}
                  </span>
                  <span
                    className={`hidden text-sm font-medium sm:inline ${
                      active ? "text-ink" : "text-muted"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="p-5 sm:p-7">
          <AnimatePresence mode="wait">
            {confirmedRef ? (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-6 text-center"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-tint text-teal">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-teal">
                  Demande enregistrée · {confirmedRef}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                  Votre rendez-vous est pré-réservé
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                  Notre secrétariat vous confirme ce créneau sous 15 minutes aux
                  heures d&apos;ouverture. Pour une réponse immédiate, envoyez
                  le récapitulatif sur WhatsApp.
                </p>

                <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-teal/20 bg-ice p-4 text-left text-sm">
                  <p className="font-semibold text-ink">{motif.label}</p>
                  <p className="mt-1 text-ink-soft">
                    {day.label} {day.date} {day.month} à{" "}
                    <strong className="text-teal-dark">{slot}</strong>
                  </p>
                  <p className="mt-0.5 text-muted">{doctor.name}</p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappSummary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirmer sur WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetBooking}
                    className="inline-flex min-h-[48px] items-center rounded-full border border-ink/12 bg-canvas px-5 text-sm font-medium text-ink hover:bg-ice"
                  >
                    Nouveau rendez-vous
                  </button>
                </div>
              </motion.div>
            ) : step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  Quel est le motif de votre visite ?
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Sélectionnez un soin pour afficher les créneaux adaptés.
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {BOOKING_MOTIFS.map((item) => {
                    const selected = motifId === item.id;
                    const isUrgent = item.id === "urgence";
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setMotifId(item.id)}
                        className={`flex min-h-[76px] flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all ${
                          selected
                            ? isUrgent
                              ? "border-urgent bg-urgent-bg ring-1 ring-urgent/30"
                              : "border-teal bg-teal-tint ring-1 ring-teal/30"
                            : "border-ink/[0.08] bg-canvas hover:border-teal/40 hover:bg-ice/60"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] ${
                              isUrgent
                                ? "bg-urgent/12 text-urgent"
                                : "bg-ice-deep text-teal-dark"
                            }`}
                          >
                            {item.tag}
                          </span>
                          <span className="font-mono text-[11px] text-muted">
                            {item.duration}
                          </span>
                        </div>
                        <span className="mt-2 text-[15px] font-semibold text-ink">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
                  >
                    Choisir un créneau
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ) : step === 2 ? (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  Choisissez votre praticien et un horaire
                </h3>

                {/* Praticien */}
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Praticien
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {DOCTORS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDoctorId(d.id)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all ${
                        doctorId === d.id
                          ? "border-teal bg-teal text-white"
                          : "border-ink/10 bg-canvas text-ink-soft hover:border-teal/40"
                      }`}
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      {d.name}
                    </button>
                  ))}
                </div>

                {/* Jour */}
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Jour souhaité
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {BOOKING_DAYS.map((d) => {
                    const active = dayId === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDayId(d.id)}
                        className={`flex min-h-[68px] flex-col items-center justify-center rounded-2xl border transition-all ${
                          active
                            ? "border-teal bg-teal text-white shadow-sm"
                            : "border-ink/[0.08] bg-ice/60 text-ink hover:border-teal/40"
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] uppercase ${
                            active ? "text-white/80" : "text-muted"
                          }`}
                        >
                          {d.label}
                        </span>
                        <span className="text-lg font-bold leading-tight">
                          {d.date}
                        </span>
                        <span
                          className={`text-[10px] ${
                            active ? "text-white/85" : "text-muted"
                          }`}
                        >
                          {d.month}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Créneaux */}
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Créneau disponible
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {BOOKING_SLOTS.map((s) => {
                    const active = slot === s.time;
                    return (
                      <button
                        key={s.time}
                        type="button"
                        disabled={s.busy}
                        onClick={() => setSlot(s.time)}
                        className={`min-h-[44px] rounded-xl border font-mono text-sm font-medium tabular-nums transition-all ${
                          s.busy
                            ? "cursor-not-allowed border-ink/[0.05] bg-ice text-muted/45 line-through"
                            : active
                              ? "border-teal bg-teal text-white shadow-xs"
                              : "border-ink/10 bg-canvas text-ink hover:border-teal/50 hover:bg-teal-tint"
                        }`}
                      >
                        {s.time}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-ink/10 px-4 text-sm font-medium text-ink-soft hover:bg-ice"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Retour
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
                  >
                    Continuer
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="step3"
                onSubmit={handleConfirm}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.22 }}
              >
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  Vos coordonnées pour la confirmation
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Aucun paiement en ligne requis. Confirmation par téléphone ou
                  WhatsApp.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rdv-name"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                    >
                      Nom complet
                    </label>
                    <input
                      id="rdv-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ex. : Clarisse Hounkpatin"
                      className="min-h-[46px] w-full rounded-xl border border-ink/12 bg-ice/50 px-4 text-sm text-ink outline-none focus:border-teal focus:bg-canvas"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rdv-phone"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                    >
                      Téléphone / WhatsApp
                    </label>
                    <input
                      id="rdv-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+229 01 ..."
                      className="min-h-[46px] w-full rounded-xl border border-ink/12 bg-ice/50 px-4 text-sm text-ink outline-none focus:border-teal focus:bg-canvas"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="rdv-notes"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                  >
                    Précision utile (facultatif)
                  </label>
                  <textarea
                    id="rdv-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Sensibilité particulière, douleur récente, préférence horaire…"
                    className="w-full resize-none rounded-xl border border-ink/12 bg-ice/50 p-4 text-sm text-ink outline-none focus:border-teal focus:bg-canvas"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-ink/10 px-4 text-sm font-medium text-ink-soft hover:bg-ice"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Retour
                  </button>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(14,124,134,0.65)] transition-colors hover:bg-teal-dark"
                  >
                    Valider mon rendez-vous
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Colonne récapitulative en direct */}
      <aside className="flex flex-col justify-between rounded-3xl border border-teal/15 bg-gradient-to-b from-ice via-teal-tint/60 to-canvas p-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal">
            Récapitulatif
          </span>
          <h4 className="mt-2 text-lg font-semibold text-ink">
            Votre rendez-vous
          </h4>

          <dl className="mt-5 space-y-4 border-t border-teal/15 pt-4 text-sm">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Motif
                </dt>
                <dd className="font-semibold text-ink">{motif.label}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Praticien
                </dt>
                <dd className="font-semibold text-ink">{doctor.name}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Date & heure
                </dt>
                <dd className="font-semibold text-ink">
                  {day.label} {day.date} {day.month} · {slot}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Durée estimée
                </dt>
                <dd className="font-medium text-ink-soft">{motif.duration}</dd>
              </div>
            </div>
          </dl>
        </div>

        <p className="mt-6 rounded-2xl border border-ink/[0.06] bg-canvas p-3.5 text-xs leading-relaxed text-muted">
          Annulation ou report gratuit jusqu&apos;à 4 heures avant le créneau.
          En cas de forte douleur, appelez le{" "}
          <strong className="text-urgent">{CLINIC.phone}</strong>.
        </p>
      </aside>
    </div>
  );
}
