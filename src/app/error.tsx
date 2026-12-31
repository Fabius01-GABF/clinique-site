"use client";

import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-28 text-center">
      <div className="max-w-md rounded-3xl border border-ink/[0.08] bg-canvas p-8 shadow-sm">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-teal">
          Azur Dentaire
        </p>
        <h1 className="mt-2 text-2xl font-bold text-ink">
          Petit souci de connexion
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          La page n&apos;a pas pu s&apos;afficher correctement. Essayez de la
          recharger ou revenez à l&apos;accueil.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark"
          >
            <RefreshCw className="h-4 w-4" />
            Réessayer
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-full border border-ink/15 bg-ice px-5 text-sm font-medium text-ink hover:border-teal"
          >
            Accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
