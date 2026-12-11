"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import confetti from "canvas-confetti";
import { Cake, Heart, RotateCcw, Sparkles } from "lucide-react";
import { REASONS_I_LOVE_YOU } from "@/lib/constants";

const CANDLE_POSITIONS = [
  { id: 0, x: 96, height: 42 },
  { id: 1, x: 128, height: 48 },
  { id: 2, x: 160, height: 54 },
  { id: 3, x: 192, height: 48 },
  { id: 4, x: 224, height: 42 },
];

const BALLOONS = [
  { left: "8%", color: "#f472b6", delay: 0, dur: 6.2 },
  { left: "20%", color: "#fde68a", delay: 0.3, dur: 5.8 },
  { left: "34%", color: "#fb7185", delay: 0.15, dur: 6.8 },
  { left: "50%", color: "#f9a8d4", delay: 0.45, dur: 5.9 },
  { left: "66%", color: "#fca5a5", delay: 0.2, dur: 6.5 },
  { left: "80%", color: "#fcd34d", delay: 0.5, dur: 6.1 },
  { left: "91%", color: "#ec4899", delay: 0.1, dur: 5.7 },
];

const FALLING_SPARKLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + ((i * 5.2) % 90)}%`,
  delay: (i % 6) * 0.25,
  dur: 3.4 + (i % 4) * 0.55,
  symbol: i % 2 === 0 ? "❤️" : "✨",
}));

function playSoftCelebrationChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    // Warm romantic major-9th chime arpeggio (C5, E5, G5, B5, D6, G6)
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.11 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 1.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 1.45);
    });
    setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 2600);
  } catch {
    // Web Audio API unavailable or blocked — fail silently
  }
}

function fireBirthdayConfetti() {
  const colors = ["#f472b6", "#fb7185", "#fde68a", "#fff1f2", "#e11d48"];
  void confetti({
    particleCount: 85,
    spread: 75,
    origin: { y: 0.62 },
    colors,
  });
  setTimeout(() => {
    void confetti({
      particleCount: 55,
      angle: 60,
      spread: 58,
      origin: { x: 0.12, y: 0.65 },
      colors,
    });
    void confetti({
      particleCount: 55,
      angle: 120,
      spread: 58,
      origin: { x: 0.88, y: 0.65 },
      colors,
    });
  }, 240);
}

export function MakeAWishSection() {
  const [litCandles, setLitCandles] = useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
  ]);
  const [celebrating, setCelebrating] = useState(false);
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const celebratedRef = useRef(false);
  const reduce = useReducedMotion();

  const triggerCelebration = useCallback(() => {
    if (celebratedRef.current) return;
    celebratedRef.current = true;
    setCelebrating(true);
    playSoftCelebrationChime();
    if (!reduce) {
      fireBirthdayConfetti();
    }
  }, [reduce]);

  useEffect(() => {
    if (litCandles.every((lit) => !lit)) {
      triggerCelebration();
    }
  }, [litCandles, triggerCelebration]);

  const blowAllCandles = () => {
    setLitCandles([false, false, false, false, false]);
  };

  const toggleSingleCandle = (idx: number) => {
    setLitCandles((prev) => {
      if (!prev[idx]) return prev;
      const next = [...prev];
      next[idx] = false;
      return next;
    });
  };

  const relightCandles = () => {
    celebratedRef.current = false;
    setCelebrating(false);
    setLitCandles([true, true, true, true, true]);
  };

  const toggleCard = (id: number) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const remaining = litCandles.filter(Boolean).length;

  return (
    <section
      id="make-a-wish"
      aria-label="Make a birthday wish and reasons I love you"
      className="relative overflow-hidden bg-[#1a0b14] px-4 py-24 sm:px-6 md:py-32"
    >
      {/* Floating Balloons & Falling Hearts on Celebration */}
      <AnimatePresence>
        {celebrating && !reduce && (
          <motion.div
            key="celebration-fx"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
          >
            {BALLOONS.map((b, idx) => (
              <motion.div
                key={`balloon-${idx}`}
                style={{ left: b.left }}
                initial={{ y: "108vh", opacity: 0.95, scale: 0.9 }}
                animate={{
                  y: "-25vh",
                  x: [0, idx % 2 === 0 ? 18 : -18, 0],
                  opacity: [0.95, 1, 0],
                }}
                transition={{
                  duration: b.dur,
                  delay: b.delay,
                  ease: "easeOut",
                }}
                className="absolute bottom-0 flex flex-col items-center"
              >
                <div
                  className="h-14 w-11 rounded-full shadow-[inset_-4px_-6px_12px_rgba(0,0,0,0.25)]"
                  style={{ backgroundColor: b.color }}
                />
                <div className="h-10 w-px bg-rose-200/40" />
              </motion.div>
            ))}

            {FALLING_SPARKLES.map((s) => (
              <motion.span
                key={`fall-${s.id}`}
                style={{ left: s.left }}
                initial={{ y: "-8vh", opacity: 0 }}
                animate={{ y: "105vh", opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: s.dur,
                  delay: s.delay,
                  ease: "linear",
                }}
                className="absolute top-0 text-lg select-none"
              >
                {s.symbol}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Cake Stage */}
      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-200/20 bg-white/[0.04] px-4 py-1.5 text-xs uppercase tracking-[0.26em] text-rose-200/85">
            <Cake className="size-3.5 text-amber-200" />
            <span>Close Your Eyes</span>
          </span>
          <h2 className="mt-4 font-serif text-3xl font-light text-[#fdf6ee] sm:text-5xl">
            Make a wish, my love
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-rose-100/70 sm:text-base">
            {celebrating
              ? "May every single dream in your heart come true, baby! 🥹❤️"
              : "Tap each candle or press the button below to blow them out."}
          </p>
        </motion.div>

        {/* Banner Dropping In on Blow-Out */}
        <AnimatePresence>
          {celebrating && (
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -36, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="mx-auto mt-8 max-w-lg rounded-2xl border border-amber-200/35 bg-gradient-to-r from-rose-500/25 via-amber-400/20 to-rose-500/25 px-6 py-4 backdrop-blur-md shadow-[0_0_40px_rgba(244,114,182,0.3)]"
            >
              <p className="font-script text-3xl text-amber-100 sm:text-4xl">
                🎉 Happy Birthday Harika! 🎂❤️
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Big Animated Birthday Cake SVG */}
        <div className="relative mx-auto mt-10 flex max-w-[340px] flex-col items-center">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-4 h-44 w-64 rounded-full blur-3xl transition-opacity duration-700 ${
              remaining > 0 ? "bg-amber-300/25 opacity-100" : "bg-rose-400/15 opacity-50"
            }`}
          />

          <svg
            viewBox="0 0 320 290"
            className="relative z-10 w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)]"
            role="img"
            aria-label="Interactive birthday cake with 5 candles"
          >
            <defs>
              <linearGradient id="cakePlate" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#d4b483" />
                <stop offset="50%" stopColor="#fef3c7" />
                <stop offset="100%" stopColor="#c09864" />
              </linearGradient>
              <linearGradient id="tierBottom" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#9d174d" />
                <stop offset="100%" stopColor="#6b1035" />
              </linearGradient>
              <linearGradient id="tierTop" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#be185d" />
                <stop offset="100%" stopColor="#831843" />
              </linearGradient>
              <linearGradient id="icing" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#fff5f7" />
                <stop offset="100%" stopColor="#fbcfe8" />
              </linearGradient>
              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Cake Pedestal Plate */}
            <ellipse cx="160" cy="264" rx="134" ry="14" fill="url(#cakePlate)" />
            <rect x="136" y="264" width="48" height="14" rx="4" fill="#b48a58" />
            <ellipse cx="160" cy="278" rx="60" ry="7" fill="url(#cakePlate)" />

            {/* Bottom Cake Tier */}
            <rect
              x="48"
              y="186"
              width="224"
              height="76"
              rx="18"
              fill="url(#tierBottom)"
            />
            {/* Bottom Tier Frosting Drips */}
            <path
              d="M48 198 Q64 218 80 198 Q96 224 112 198 Q128 216 144 198 Q160 225 176 198 Q192 216 208 198 Q224 222 240 198 Q256 215 272 198 L272 186 Q272 178 260 178 L60 178 Q48 178 48 186 Z"
              fill="url(#icing)"
            />
            {/* Gold Pearls on Bottom Rim */}
            {[64, 88, 112, 136, 160, 184, 208, 232, 256].map((cx) => (
              <circle key={cx} cx={cx} cy="256" r="4" fill="#fde68a" />
            ))}

            {/* Top Cake Tier */}
            <rect
              x="76"
              y="118"
              width="168"
              height="66"
              rx="16"
              fill="url(#tierTop)"
            />
            {/* Top Tier Frosting Drips */}
            <path
              d="M76 130 Q92 150 108 130 Q124 154 140 130 Q156 148 172 130 Q188 154 204 130 Q220 148 244 130 L244 120 Q244 112 232 112 L88 112 Q76 112 76 120 Z"
              fill="url(#icing)"
            />

            {/* Fondant Plaque "Harika" */}
            <rect
              x="114"
              y="206"
              width="92"
              height="32"
              rx="16"
              fill="#fff5f7"
              stroke="#fde68a"
              strokeWidth="1.5"
            />
            <text
              x="160"
              y="227"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontStyle="italic"
              fontSize="16"
              fill="#831843"
            >
              Harika ♥
            </text>

            {/* 5 Interactive Candles */}
            {CANDLE_POSITIONS.map((c, idx) => {
              const isLit = litCandles[idx];
              const topY = 114 - c.height;
              return (
                <g
                  key={c.id}
                  onClick={() => toggleSingleCandle(idx)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Candle ${idx + 1}: ${isLit ? "lit, tap to blow out" : "blown out"}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleSingleCandle(idx);
                    }
                  }}
                >
                  {/* Larger invisible tap target for mobile */}
                  <rect
                    x={c.x - 14}
                    y={topY - 32}
                    width="28"
                    height={c.height + 34}
                    fill="transparent"
                  />
                  {/* Candle Body */}
                  <rect
                    x={c.x - 5}
                    y={topY}
                    width="10"
                    height={c.height}
                    rx="4"
                    fill={idx % 2 === 0 ? "#fde68a" : "#fbcfe8"}
                  />
                  {/* Wick */}
                  <line
                    x1={c.x}
                    y1={topY}
                    x2={c.x}
                    y2={topY - 7}
                    stroke="#451a03"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {isLit ? (
                    <g>
                      <circle cx={c.x} cy={topY - 16} r="18" fill="url(#flameGlow)" />
                      <motion.path
                        d={`M ${c.x} ${topY - 28} C ${c.x + 7} ${topY - 18}, ${c.x + 6} ${topY - 8}, ${c.x} ${topY - 7} C ${c.x - 6} ${topY - 8}, ${c.x - 7} ${topY - 18}, ${c.x} ${topY - 28} Z`}
                        fill="#fb923c"
                        animate={
                          reduce
                            ? undefined
                            : {
                                scaleY: [1, 1.12, 0.94, 1],
                                rotate: [-2, 3, -2, 0],
                              }
                        }
                        transition={{
                          duration: 0.75 + idx * 0.08,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        style={{ transformOrigin: `${c.x}px ${topY - 7}px` }}
                      />
                      <path
                        d={`M ${c.x} ${topY - 22} C ${c.x + 3.5} ${topY - 15}, ${c.x + 3} ${topY - 9}, ${c.x} ${topY - 8} C ${c.x - 3} ${topY - 9}, ${c.x - 3.5} ${topY - 15}, ${c.x} ${topY - 22} Z`}
                        fill="#fef08a"
                      />
                    </g>
                  ) : (
                    <motion.path
                      initial={{ opacity: 0.8, y: 0 }}
                      animate={{ opacity: 0, y: -18 }}
                      transition={{ duration: 1.2 }}
                      d={`M ${c.x} ${topY - 9} Q ${c.x - 5} ${topY - 18} ${c.x + 3} ${topY - 27}`}
                      fill="none"
                      stroke="#f5d0fe"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Make a Wish / Relight Button */}
          <div className="mt-6 flex flex-col items-center gap-3">
            {remaining > 0 ? (
              <button
                type="button"
                onClick={blowAllCandles}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-300 via-rose-400 to-amber-200 px-7 py-3.5 text-base font-medium text-[#1a0b14] shadow-[0_0_35px_rgba(244,114,182,0.4)] transition hover:scale-[1.03] active:scale-[0.98]"
              >
                <Sparkles className="size-4" />
                <span>Make a wish 🎂</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={relightCandles}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-rose-200/25 bg-white/[0.06] px-6 py-2.5 text-sm text-rose-100 backdrop-blur-md transition hover:border-rose-300/50 hover:bg-white/[0.12]"
              >
                <RotateCcw className="size-3.5" />
                <span>Relight candles ✨</span>
              </button>
            )}
          </div>
        </div>

        {/* 6 Flip Cards: Reasons why I love you */}
        <div className="mt-24 md:mt-28">
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <p className="text-xs uppercase tracking-[0.28em] text-rose-300/80">
              Six of a Million
            </p>
            <h3 className="mt-3 font-serif text-3xl font-light text-[#fdf6ee] sm:text-4xl">
              Reasons why I love you
            </h3>
            <p className="mt-2 text-sm text-rose-100/60">
              Tap each card to reveal a little piece of my heart
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS_I_LOVE_YOU.map((item, idx) => {
              const isFlipped = Boolean(flippedCards[item.id]);
              return (
                <motion.div
                  key={item.id}
                  initial={reduce ? undefined : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="h-56 [perspective:1200px]"
                >
                  <button
                    type="button"
                    onClick={() => toggleCard(item.id)}
                    aria-pressed={isFlipped}
                    className="relative h-full w-full cursor-pointer text-left [transform-style:preserve-3d] transition-transform duration-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 rounded-2xl"
                    style={{
                      transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                    }}
                  >
                    {/* Card Front */}
                    <div className="absolute inset-0 flex flex-col items-center justify-between rounded-2xl border border-rose-200/20 bg-gradient-to-br from-[#2d1221]/90 to-[#1e0c16]/95 p-6 text-center shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-md [backface-visibility:hidden]">
                      <div className="flex w-full items-center justify-between text-xs tracking-[0.2em] text-rose-300/70">
                        <span>{item.number}</span>
                        <Heart className="size-3.5 text-rose-400/70" />
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-3xl">{item.emoji}</span>
                        <p className="font-serif text-2xl font-light text-[#fdf6ee]">
                          {item.title}
                        </p>
                      </div>
                      <span className="text-xs uppercase tracking-[0.22em] text-amber-200/75">
                        Tap to reveal 💌
                      </span>
                    </div>

                    {/* Card Back */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-between rounded-2xl border border-amber-200/35 bg-gradient-to-br from-[#3e162b] via-[#2b101e] to-[#1d0a14] p-6 text-center shadow-[0_18px_45px_rgba(244,114,182,0.18)] [backface-visibility:hidden]"
                      style={{ transform: "rotateY(180deg)" }}
                    >
                      <span className="text-xs uppercase tracking-[0.24em] text-amber-200/80">
                        {item.title} {item.emoji}
                      </span>
                      <p className="text-sm leading-relaxed text-[#fdf6ee]/95 sm:text-[15px]">
                        {item.reason}
                      </p>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-rose-200/60">
                        Tap to flip back
                      </span>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
