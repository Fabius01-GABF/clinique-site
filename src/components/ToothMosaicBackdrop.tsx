"use client";

import { motion } from "framer-motion";

const TOOTH_PATH =
  "M7.5 4.5C4.8 4.5 3.5 6.8 3.5 9.6c0 3.3 1.4 5.9 2.2 9.1.5 1.9 2.3 2.1 3 .2l1.6-4.1c.5-1.2 1.8-1.2 2.3 0l1.6 4.1c.7 1.9 2.5 1.7 3-.2.8-3.2 2.2-5.8 2.2-9.1 0-2.8-1.3-5.1-4-5.1-1.7 0-2.8.8-3.9 1.6-1.1-.8-2.2-1.6-4-1.6Z";

const COLS = 12;
const ROWS = 3;

/**
 * Mosaïque fondue d'icônes dent située exactement derrière la pilule d'en-tête :
 * bien visible en haut, puis fondu progressif jusqu'à disparaître vers le bas.
 */
export function ToothMosaicBackdrop() {
  const cells = Array.from({ length: ROWS * COLS }, (_, i) => {
    const row = Math.floor(i / COLS);
    const col = i % COLS;
    const isStrong = (row + col) % 3 === 0;
    const isMid = (row + col) % 2 === 0;
    const delay = (col * 0.12 + row * 0.22) % 2.2;
    return { i, row, col, isStrong, isMid, delay };
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[132px] overflow-hidden sm:h-[148px]"
      style={{
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.82) 38%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.82) 38%, rgba(0,0,0,0) 100%)",
      }}
    >
      <div className="mx-auto grid h-full max-w-6xl grid-cols-7 gap-2 px-2 pt-1.5 sm:grid-cols-10 sm:gap-2.5 md:grid-cols-12">
        {cells.map((cell) => (
          <motion.div
            key={cell.i}
            animate={{
              opacity: cell.isStrong
                ? [0.68, 1, 0.68]
                : cell.isMid
                  ? [0.46, 0.78, 0.46]
                  : [0.28, 0.54, 0.28],
            }}
            transition={{
              duration: 5 + (cell.col % 3),
              delay: cell.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex aspect-square items-center justify-center rounded-xl border border-teal/20 bg-gradient-to-br from-white/85 via-[#dce9ff]/85 to-[#b8d3ff]/75 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-teal sm:h-6 sm:w-6"
            >
              <path
                d={TOOTH_PATH}
                fill="currentColor"
                fillOpacity={cell.isStrong ? 0.72 : cell.isMid ? 0.5 : 0.32}
              />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
