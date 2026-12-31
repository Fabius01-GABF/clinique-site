"use client";

import {
  AlertCircle,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { CLINIC, URGENCY_SIGNS } from "@/lib/clinic-data";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSend(e: FormEvent) {
    e.preventDefault();
    const txt = [
      `Bonjour ${CLINIC.name},`,
      name ? `Je suis ${name}.` : "",
      phone ? `Téléphone : ${phone}` : "",
      message ? `\nMessage :\n${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(txt)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <>
      <ClinicHeader />
      <main id="contenu-principal" className="min-h-screen bg-transparent pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Contact & urgences
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
              Nous sommes là{" "}
              <span className="font-serif-editorial text-[1.14em] font-normal text-teal">pour vous répondre.</span>
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
              Une question avant votre visite ou une douleur urgente ? Contactez
              directement notre équipe.
            </p>
          </div>

          <div
            id="urgence"
            className="mt-10 grid scroll-mt-28 gap-6 lg:grid-cols-2"
          >
            {/* Urgences */}
            <div className="urgent-rim flex flex-col justify-between rounded-3xl p-7">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-urgent/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-urgent">
                  <span className="h-2 w-2 rounded-full bg-urgent pulse-urgent" />
                  Urgences 7j/7
                </span>
                <h2 className="mt-4 text-2xl font-bold text-ink">
                  Douleur intense ou dent cassée ?
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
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
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-urgent px-6 text-sm font-semibold text-white hover:opacity-90"
                >
                  <Phone className="h-4 w-4" />
                  Appeler · {CLINIC.phone}
                </a>
                <a
                  href={`https://wa.me/${CLINIC.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-urgent/30 bg-canvas px-5 text-sm font-semibold text-urgent hover:bg-urgent-bg"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Formulaire simple */}
            <form
              onSubmit={handleSend}
              className="rounded-3xl border border-ink/[0.08] bg-ice/55 p-7"
            >
              <h2 className="text-xl font-bold text-ink">
                Envoyer un message rapide
              </h2>
              <p className="mt-1 text-sm text-muted">
                Votre message s&apos;ouvre directement prêt sur WhatsApp.
              </p>

              <div className="mt-5 space-y-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Votre nom"
                  className="min-h-[46px] w-full rounded-xl border border-ink/10 bg-canvas px-4 text-sm outline-none focus:border-teal"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Votre téléphone / WhatsApp"
                  className="min-h-[46px] w-full rounded-xl border border-ink/10 bg-canvas px-4 text-sm outline-none focus:border-teal"
                />
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Comment pouvons-nous vous aider ?"
                  className="w-full resize-none rounded-xl border border-ink/10 bg-canvas p-4 text-sm outline-none focus:border-teal"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-teal px-6 text-sm font-semibold text-white hover:bg-teal-dark"
              >
                <Send className="h-4 w-4" />
                Envoyer sur WhatsApp
              </button>
            </form>
          </div>

          {/* Plan d'accès */}
          <div className="mt-10 rounded-3xl border border-ink/[0.08] bg-ice/40 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                  Localisation
                </p>
                <h2 className="mt-1 text-xl font-bold text-ink">
                  {CLINIC.address}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {CLINIC.hoursWeek} · {CLINIC.hoursSat}
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Haie+Vive+Cotonou"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark"
              >
                <Navigation className="h-4 w-4" />
                Ouvrir l&apos;itinéraire
              </a>
            </div>
            <div className="medical-grid relative mt-6 flex h-44 items-center justify-center rounded-2xl border border-teal/15 bg-ice">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-canvas/90"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-1/3 w-3 bg-canvas/90"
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
        </div>
      </main>
      <ClinicFooter />
    </>
  );
}
