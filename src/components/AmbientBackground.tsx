"use client";

import { useEffect, useRef } from "react";

/**
 * Arrière-plan vivant optimisé 60fps :
 * - Aurores bleu cobalt / platine douces (GPU transform uniquement)
 * - Réseau de particules interactif sur desktop (désactivé sur mobile < 768px
 *   pour garantir une fluidité maximale sur smartphone)
 * - Se met en pause automatiquement quand l'onglet est masqué
 */
export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    // Évite le coût O(N²) du canvas sur mobile pour des transitions ultra-fluides
    if (reducedMotion || isMobile) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const count = 34;
    const maxDist = 145;

    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.6 + Math.random() * 2.0,
      alpha: 0.22 + Math.random() * 0.3,
    }));

    const pointer = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    let paused = document.hidden;
    const onVisibility = () => {
      paused = document.hidden;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    let frameId = 0;

    const draw = () => {
      if (!paused) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          a.x += a.vx;
          a.y += a.vy;

          if (a.x < -10) a.x = width + 10;
          if (a.x > width + 10) a.x = -10;
          if (a.y < -10) a.y = height + 10;
          if (a.y > height + 10) a.y = -10;

          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist > 0 && pdist < 130) {
            const push = (130 - pdist) / 130;
            a.x += (pdx / pdist) * push * 1.2;
            a.y += (pdy / pdist) * push * 1.2;
          }

          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < maxDist) {
              const opacity = (1 - dist / maxDist) * 0.18;
              ctx.strokeStyle = `rgba(21, 96, 212, ${opacity.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(21, 96, 212, ${a.alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      frameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="ambient-gradient absolute inset-0" />
      <div className="ambient-orb ambient-orb-1 hidden sm:block" />
      <div className="ambient-orb ambient-orb-2 hidden sm:block" />
      <div className="ambient-orb ambient-orb-3 hidden md:block" />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 hidden h-full w-full opacity-90 md:block"
      />
      <div className="ambient-grain absolute inset-0" />
    </div>
  );
}
