"use client";

import { motion } from "framer-motion";

const TOOTH_PATH =
  "M7.5 4.5C4.8 4.5 3.5 6.8 3.5 9.6c0 3.3 1.4 5.9 2.2 9.1.5 1.9 2.3 2.1 3 .2l1.6-4.1c.5-1.2 1.8-1.2 2.3 0l1.6 4.1c.7 1.9 2.5 1.7 3-.2.8-3.2 2.2-5.8 2.2-9.1 0-2.8-1.3-5.1-4-5.1-1.7 0-2.8.8-3.9 1.6-1.1-.8-2.2-1.6-4-1.6Z";

const COLS = 10;
const ROWS = 4;

/**
 * Mosaïque fondue d'icônes dent placée EN FOND derrière le contenu
 * (palette blanc / platine / bleu cobalt bien perceptible).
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
      className="pointer-events-none fixed inset-x-0 top-0 -z-[5] h-[440px] overflow-hidden sm:h-[520px]"
      style={{
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 58%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 58%, rgba(0,0,0,0) 100%)",
      }}
    >
      <div className="mx-auto grid h-full max-w-6xl grid-cols-5 gap-3 px-4 pt-4 sm:grid-cols-8 sm:gap-4 md:grid-cols-10">
        {cells.map((cell) => (
          <motion.div
            key={cell.i}
            animate={{
              opacity: cell.isStrong
                ? [0.55, 0.9, 0.55]
                : cell.isMid
                  ? [0.35, 0.65, 0.35]
                  : [0.18, 0.42, 0.18],
            }}
            transition={{
              duration: 5.5 + (cell.col % 3),
              delay: cell.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex aspect-square items-center justify-center rounded-2xl border border-teal/20 bg-gradient-to-br from-white/80 via-[#dce9ff]/80 to-[#bfd6ff]/70 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_8px_22px_-16px_rgba(21,96,212,0.35)]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-7 w-7 text-teal sm:h-8 sm:w-8"
            >
              <path
                d={TOOTH_PATH}
                fill="currentColor"
                fillOpacity={cell.isStrong ? 0.65 : cell.isMid ? 0.42 : 0.26}
              />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
