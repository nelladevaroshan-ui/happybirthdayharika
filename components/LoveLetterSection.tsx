"use client";

import { motion, useReducedMotion } from "motion/react";
import { Heart, Feather } from "lucide-react";
import { LOVE_LETTER_PARAGRAPHS } from "@/lib/constants";

export function LoveLetterSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="love-letter"
      aria-label="A love letter for Harika"
      className="relative overflow-hidden bg-[#1a0b14] px-4 py-24 sm:px-6 md:py-32"
    >
      {/* Ambient radial light behind the letter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(190,24,93,0.16)_0%,rgba(251,191,36,0.06)_40%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-20 mx-auto max-w-2xl">
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-200/20 bg-white/[0.04] px-4 py-1.5 text-xs uppercase tracking-[0.26em] text-rose-200/85">
            <Feather className="size-3.5 text-amber-200" />
            <span>From My Heart</span>
          </span>
          <h2 className="mt-4 font-serif text-3xl font-light text-[#fdf6ee] sm:text-5xl">
            Words I carry for you
          </h2>
        </motion.div>

        {/* Glassmorphism / warm parchment-dark letter sheet */}
        <motion.article
          initial={reduce ? undefined : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[28px] border border-rose-200/20 bg-gradient-to-b from-[#2b1220]/90 via-[#220e19]/92 to-[#190912]/95 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,241,242,0.12)] backdrop-blur-xl sm:p-12 md:p-14"
        >
          {/* Inner hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[20px] border border-rose-200/10 sm:inset-4"
          />

          {/* Wax seal emblem */}
          <div className="relative mb-8 flex flex-col items-center">
            <div className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-rose-500 via-rose-700 to-rose-900 shadow-[0_8px_24px_rgba(190,18,60,0.5),inset_0_1px_2px_rgba(255,255,255,0.35)] ring-2 ring-amber-200/25">
              <div className="flex items-center gap-0.5 text-[#fdf6ee]">
                <span className="font-serif text-sm font-semibold">H</span>
                <Heart className="size-3 fill-amber-200 text-amber-200" />
              </div>
            </div>
            <p className="mt-4 font-script text-3xl text-rose-200 sm:text-4xl">
              My Dearest Harika,
            </p>
          </div>

          {/* Paragraph-by-paragraph scroll reveal */}
          <div className="relative space-y-6 text-[16px] leading-[1.82] text-[#f7eae4]/90 sm:text-[17.5px]">
            {LOVE_LETTER_PARAGRAPHS.map((para, idx) => (
              <motion.p
                key={idx}
                initial={reduce ? undefined : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.65,
                  delay: reduce ? 0 : Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  para.isGreeting
                    ? "font-serif text-xl font-normal text-amber-100 sm:text-2xl"
                    : para.isBold
                      ? "font-semibold text-[#fdf6ee]"
                      : para.isHighlight
                        ? "rounded-2xl border border-rose-300/20 bg-rose-500/10 px-5 py-4 text-center font-serif text-xl tracking-wide text-rose-100 sm:text-2xl"
                        : "font-light text-[#f4e6df]/90"
                }
              >
                {para.text}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-10 flex items-center justify-end border-t border-rose-200/10 pt-6"
          >
            <p className="font-script text-2xl text-amber-200/90 sm:text-3xl">
              Yours, always & forever ❤️
            </p>
          </motion.div>
        </motion.article>
      </div>
    </section>
  );
}
