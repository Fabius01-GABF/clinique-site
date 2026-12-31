import { Suspense } from "react";
import { ClinicHeader } from "@/components/ClinicHeader";
import { ClinicFooter } from "@/components/ClinicFooter";
import { BookingClientWrapper } from "@/components/BookingClientWrapper";

export const metadata = {
  title: "Prendre rendez-vous | Azur Dentaire",
  description:
    "Réservez votre créneau dentaire en ligne en 3 étapes : motif, praticien et horaire.",
};

export default function RendezVousPage() {
  return (
    <>
      <ClinicHeader />
      <main id="contenu-principal" className="min-h-screen bg-ice/55 pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">
              Réservation en ligne
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
              Prenez rendez-vous{" "}
              <span className="font-serif-editorial text-[1.14em] font-normal text-teal">en 1 minute.</span>
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
              Sélectionnez votre motif, un praticien et le créneau qui vous
              arrange. Aucun paiement en ligne requis.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="h-80 animate-pulse rounded-3xl bg-canvas" />
            }
          >
            <BookingClientWrapper />
          </Suspense>
        </div>
      </main>
      <ClinicFooter />
    </>
  );
}
