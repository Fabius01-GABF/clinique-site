"use client";

/**
 * Arrière-plan vivant et apaisant inspiré de l'Atelier de dégradés et
 * de l'Atelier d'animations (flottement doux + dégradé linéaire animé + grain subtil).
 * Respecte strictement `prefers-reduced-motion`.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Dégradé linéaire glacial animé (technique Atelier de dégradés) */}
      <div className="ambient-gradient absolute inset-0" />

      {/* Aurores douces sarcelle / bleu glacial flottantes */}
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />

      {/* Voile de grain très subtil (Atelier de dégradés) */}
      <div className="ambient-grain absolute inset-0" />
    </div>
  );
}
