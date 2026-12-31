export default function Loading() {
  return (
    <div
      aria-live="polite"
      className="flex min-h-[60vh] items-center justify-center bg-transparent px-6 pt-28"
    >
      <div className="flex items-center gap-3 rounded-full border border-teal/15 bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur-md">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-teal" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink-soft">
          Chargement…
        </span>
      </div>
    </div>
  );
}
