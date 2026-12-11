"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Heart, Lock, Sparkles, ChevronDown } from "lucide-react";
import {
  DATE_LOCK_HINT,
  DATE_LOCK_QUESTION,
  ENABLE_DATE_LOCK,
  SPECIAL_DATE_ANSWER,
} from "@/lib/constants";

interface IntroGateProps {
  hasBegun: boolean;
  onBegin: () => void;
}

const normalizeAnswer = (v: string) =>
  v.toLowerCase().replace(/[^a-z0-9]/g, "");

export function IntroGate({ hasBegun, onBegin }: IntroGateProps) {
  const [isUnlocked, setIsUnlocked] = useState(!ENABLE_DATE_LOCK);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState(false);
  const reduce = useReducedMotion();

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (normalizeAnswer(passcode) === normalizeAnswer(SPECIAL_DATE_ANSWER)) {
      setError(false);
      setIsUnlocked(true);
    } else {
      setError(true);
    }
  };

  return (
    <section
      id="intro-gate"
      aria-label="Welcome Harika"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#1a0b14] px-6 py-20 text-center"
    >
      {/* Layered romantic wine & rose-gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(157,23,77,0.34),transparent_58%),radial-gradient(circle_at_20%_80%,rgba(217,119,6,0.14),transparent_48%),radial-gradient(circle_at_82%_20%,rgba(244,114,182,0.16),transparent_45%)]"
      />

      {/* Subtle floating hearts inside the hero */}
      {!reduce && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[
            { left: "12%", top: "20%", delay: 0, size: 16 },
            { left: "84%", top: "24%", delay: 0.8, size: 14 },
            { left: "18%", top: "74%", delay: 1.4, size: 18 },
            { left: "80%", top: "70%", delay: 0.4, size: 15 },
            { left: "50%", top: "14%", delay: 1.1, size: 13 },
          ].map((h, i) => (
            <motion.span
              key={i}
              style={{ left: h.left, top: h.top, fontSize: h.size }}
              className="absolute text-rose-300/30 select-none"
              animate={{
                y: [0, -14, 0],
                opacity: [0.22, 0.55, 0.22],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4.5 + i * 0.6,
                repeat: Infinity,
                delay: h.delay,
                ease: "easeInOut",
              }}
            >
              ♥
            </motion.span>
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mx-auto flex max-w-xl flex-col items-center"
      >
        {/* Monogram Crest */}
        <motion.div
          animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8 flex items-center gap-2.5 rounded-full border border-rose-200/20 bg-white/[0.04] px-5 py-2 backdrop-blur-md shadow-[0_0_40px_rgba(244,114,182,0.18)]"
        >
          <span className="font-serif text-lg tracking-wider text-amber-200">H</span>
          <Heart className="size-4 fill-rose-400 text-rose-400" />
          <span className="text-xs uppercase tracking-[0.26em] text-rose-200/85">
            For Harika
          </span>
        </motion.div>

        <p className="mb-3 font-script text-2xl text-rose-300/95 sm:text-3xl">
          Happy Birthday, My Love
        </p>

        <h1 className="font-serif text-[clamp(2.35rem,7vw,4.5rem)] font-light leading-[1.08] tracking-[-0.02em] text-[#fdf6ee]">
          A digital love letter,
          <br />
          <span className="bg-gradient-to-r from-rose-200 via-amber-100 to-rose-300 bg-clip-text italic text-transparent">
            written just for you
          </span>
        </h1>

        <p className="mt-5 max-w-md text-sm leading-relaxed text-rose-100/75 sm:text-base">
          Turn your sound up, take a breath, and scroll gently through a little
          universe made for my favourite person in the world.
        </p>

        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.form
              key="date-lock"
              onSubmit={handleUnlock}
              initial={{ opacity: 0, y: 12 }}
              animate={error ? { x: [-8, 8, -6, 6, 0], opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-9 flex w-full max-w-sm flex-col items-center gap-3 rounded-2xl border border-rose-200/20 bg-white/[0.05] p-6 backdrop-blur-xl"
            >
              <div className="flex items-center gap-2 text-sm font-medium text-rose-200">
                <Lock className="size-4 text-amber-200" />
                <span>{DATE_LOCK_QUESTION}</span>
              </div>
              <input
                type="text"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  if (error) setError(false);
                }}
                placeholder="Type our date..."
                aria-label="Special date"
                className="w-full rounded-xl border border-rose-200/25 bg-[#12060d]/70 px-4 py-3 text-center text-sm text-[#fdf6ee] placeholder:text-rose-200/40 focus:border-rose-300 focus:outline-none"
              />
              {error ? (
                <p className="text-xs text-rose-300">
                  Not quite, baby! {DATE_LOCK_HINT}
                </p>
              ) : (
                <p className="text-xs text-rose-100/50">{DATE_LOCK_HINT}</p>
              )}
              <button
                type="submit"
                className="mt-1 w-full cursor-pointer rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-amber-200 px-6 py-3 text-sm font-semibold text-[#1a0b14] shadow-[0_8px_30px_rgba(244,114,182,0.4)] transition hover:brightness-110"
              >
                Unlock my surprise ✨
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="begin-cta"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 flex flex-col items-center gap-5"
            >
              <button
                type="button"
                onClick={onBegin}
                className="group relative inline-flex cursor-pointer items-center gap-3 rounded-full bg-gradient-to-r from-rose-300 via-rose-400 to-amber-200 px-8 py-4 text-base font-medium text-[#1a0b14] shadow-[0_0_40px_rgba(244,114,182,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_55px_rgba(244,114,182,0.7)] active:scale-[0.98]"
              >
                <Sparkles className="size-4 transition-transform duration-300 group-hover:rotate-12" />
                <span>Tap to begin 💌</span>
              </button>

              {hasBegun && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-rose-200/70"
                >
                  <span>Scroll gently below</span>
                  <ChevronDown className="size-3.5 animate-bounce" />
                </motion.p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
