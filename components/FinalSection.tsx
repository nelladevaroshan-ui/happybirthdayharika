"use client";

import { motion, useReducedMotion } from "motion/react";
import { Heart, RotateCcw } from "lucide-react";

interface FinalSectionProps {
  onReplay: () => void;
}

export function FinalSection({ onReplay }: FinalSectionProps) {
  const reduce = useReducedMotion();

  return (
    <footer
      id="forever"
      aria-label="Final birthday message"
      className="relative flex min-h-[85svh] w-full flex-col items-center justify-between overflow-hidden bg-[#1a0b14] px-6 pb-12 pt-28 text-center"
    >
      {/* Radiant wine-rose halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,63,94,0.24)_0%,rgba(251,191,36,0.08)_42%,transparent_72%)] blur-2xl"
      />

      {/* Local floating hearts */}
      {!reduce && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {[
            { left: "14%", top: "28%", delay: 0 },
            { left: "82%", top: "32%", delay: 0.7 },
            { left: "24%", top: "68%", delay: 1.2 },
            { left: "76%", top: "66%", delay: 0.4 },
          ].map((h, i) => (
            <motion.span
              key={i}
              style={{ left: h.left, top: h.top }}
              animate={{ y: [0, -16, 0], opacity: [0.2, 0.55, 0.2] }}
              transition={{
                duration: 4.2 + i * 0.4,
                repeat: Infinity,
                delay: h.delay,
              }}
              className="absolute text-lg text-rose-300/40 select-none"
            >
              ♥
            </motion.span>
          ))}
        </div>
      )}

      <div aria-hidden="true" />

      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 mx-auto flex max-w-3xl flex-col items-center"
      >
        {/* Beating heart */}
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  scale: [1, 1.18, 1, 1.14, 1],
                }
          }
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-8 grid size-20 place-items-center rounded-full border border-rose-300/30 bg-gradient-to-br from-rose-500/25 to-amber-300/15 shadow-[0_0_60px_rgba(244,63,94,0.45)] backdrop-blur-md"
        >
          <Heart className="size-9 fill-rose-400 text-rose-300" />
        </motion.div>

        <h2 className="bg-gradient-to-r from-[#fdf6ee] via-rose-200 to-amber-100 bg-clip-text font-serif text-[clamp(2rem,5.5vw,3.75rem)] font-light leading-[1.14] tracking-[-0.01em] text-transparent">
          I LOVE YOU SO MUCHHH, BABYYYY! ♾️❤️
        </h2>

        <p className="mt-5 max-w-md text-sm leading-relaxed text-rose-100/70 sm:text-base">
          Today and every day after, you are my whole heart, my favourite story,
          and my forever person.
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="mt-10 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-rose-200/30 bg-white/[0.06] px-7 py-3.5 text-sm font-medium text-[#fdf6ee] backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition hover:border-rose-300/60 hover:bg-rose-400/15"
        >
          <RotateCcw className="size-4 text-rose-300" />
          <span>Replay the surprise</span>
        </button>
      </motion.div>

      <div className="relative z-20 mt-20 border-t border-rose-200/10 pt-6 text-xs tracking-wider text-rose-100/55">
        Made with ❤️ just for you, Harika
      </div>
    </footer>
  );
}
