"use client";

import { motion } from "framer-motion";

const TOOTH_PATH =
  "M7.5 4.5C4.8 4.5 3.5 6.8 3.5 9.6c0 3.3 1.4 5.9 2.2 9.1.5 1.9 2.3 2.1 3 .2l1.6-4.1c.5-1.2 1.8-1.2 2.3 0l1.6 4.1c.7 1.9 2.5 1.7 3-.2.8-3.2 2.2-5.8 2.2-9.1 0-2.8-1.3-5.1-4-5.1-1.7 0-2.8.8-3.9 1.6-1.1-.8-2.2-1.6-4-1.6Z";

const COLS = 10;
const ROWS = 3;

/**
 * Mosaïque fondue d'icônes dent en haut de chaque page
 * (clin d'œil à la mosaïque de carrés en dégradé du portfolio GABF.GRAPHIKA,
 * adaptée ici en bleu cobalt / platine glacé, purement CSS/SVG ultra-léger).
 */
export function ToothMosaicBackdrop() {
  const cells = Array.from({ length: ROWS * COLS }, (_, i) => {
    const row = Math.floor(i / COLS);
    const col = i % COLS;
    const isStrong = (row + col) % 3 === 0;
    const isMid = (row + col) % 2 === 0;
    const delay = (col * 0.14 + row * 0.25) % 2.4;
    return { i, row, col, isStrong, isMid, delay };
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[5] h-[250px] overflow-hidden opacity-55 sm:h-[310px]"
      style={{
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.38) 52%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.38) 52%, rgba(0,0,0,0) 100%)",
      }}
    >
      <div className="mx-auto grid h-full max-w-6xl grid-cols-5 gap-3 px-4 pt-4 sm:grid-cols-8 sm:gap-4 md:grid-cols-10">
        {cells.map((cell) => (
          <motion.div
            key={cell.i}
            animate={{
              opacity: cell.isStrong
                ? [0.16, 0.34, 0.16]
                : cell.isMid
                  ? [0.09, 0.22, 0.09]
                  : [0.05, 0.14, 0.05],
            }}
            transition={{
              duration: 5.5 + (cell.col % 3),
              delay: cell.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex aspect-square items-center justify-center rounded-2xl border border-teal/[0.08] bg-gradient-to-br from-white/70 via-[#e8f0fe]/60 to-[#cfe0fc]/45 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6 text-teal sm:h-7 sm:w-7"
            >
              <path d={TOOTH_PATH} fill="currentColor" fillOpacity={cell.isStrong ? 0.42 : 0.22} />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
