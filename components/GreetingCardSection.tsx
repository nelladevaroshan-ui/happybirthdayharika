"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";

function CardLoader() {
  return (
    <section
      aria-label="Loading birthday card"
      className="flex min-h-[100svh] w-full flex-col items-center justify-center bg-[#f5f3e8] px-6 text-center text-[#343430]"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="grid size-14 animate-pulse place-items-center rounded-full border border-[#d4c7ad] bg-[#faf8ef] shadow-sm">
          <Heart className="size-6 fill-[#b8506a] text-[#b8506a]" />
        </div>
        <p className="font-serif text-xl italic text-[#5c5342]">
          Unfolding your card, Harika...
        </p>
        <p className="text-xs uppercase tracking-[0.24em] text-[#8f8168]">
          Prepared with love
        </p>
      </div>
    </section>
  );
}

function WebGLFallbackCard() {
  const [opened, setOpened] = useState(false);

  return (
    <section
      id="the-opening"
      aria-label="Birthday card for Harika"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_40%,#faf9f0_0%,#f5f3e8_75%)] px-6 py-20 text-[#343430]"
    >
      <div className="mb-8 text-center">
        <p className="font-serif text-lg italic text-[#7d796c]">
          A little surprise for you.
        </p>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        onClick={() => setOpened((v) => !v)}
        className="relative w-full max-w-[380px] cursor-pointer rounded-sm border border-[#e3dccb] bg-[#fcfaf2] p-8 text-center shadow-[0_20px_50px_rgba(101,86,56,0.16)] sm:p-10"
      >
        <div className="pointer-events-none absolute inset-3.5 border border-[#d4c7ad]/60" />

        <div className="relative z-10 flex min-h-[420px] flex-col items-center justify-between py-4">
          <div className="flex items-center gap-1.5 text-[#8f8168]">
            <Heart className="size-4 fill-[#b8506a] text-[#b8506a]" />
            <span className="font-serif text-xl italic">Harika</span>
          </div>

          <div className="my-6">
            <h2 className="font-serif text-[28px] leading-[1.15] text-[#3c3a32]">
              Happy Birthday,
              <br />
              My Baby Harikaaaa!
              <br />
              ❤️🥹😘🎂
            </h2>
            <div className="mx-auto my-6 h-px w-10 bg-[#ad9976]/60" />
            <p className="mx-auto max-w-[240px] text-[15px] leading-relaxed text-[#686254]">
              {opened
                ? "Scroll gently below for your love letter and our memories."
                : "Scroll slowly to open your surprise"}
            </p>
          </div>

          <p className="font-serif text-xs tracking-wide text-[#a38c6e]">
            Forever yours ❤️
          </p>
        </div>
      </motion.article>

      <p className="mt-8 text-xs uppercase tracking-[0.22em] text-[#8f8168]">
        For my Harika
      </p>
    </section>
  );
}

const DynamicLeInviteOpening = dynamic(
  () =>
    import("@/components/ui/le-invite-scroll-to-unwrap").then(
      (mod) => mod.LeInviteOpening,
    ),
  {
    ssr: false,
    loading: () => <CardLoader />,
  },
);

const emptySubscribe = () => () => {};
let cachedWebGLSupport: boolean | null = null;
function getWebGLSnapshot() {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

export function GreetingCardSection() {
  const webglSupported = useSyncExternalStore(
    emptySubscribe,
    getWebGLSnapshot,
    () => true,
  );
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (!webglSupported) return;
    let ticks = 0;
    const timer = setInterval(() => {
      ticks++;
      const el = document.getElementById("the-opening");
      if (!el) return;
      if (
        (el.dataset.ribbon === "unavailable" &&
          el.dataset.vellum === "unavailable") ||
        (ticks >= 10 && el.dataset.liReady !== "true")
      ) {
        setWebglFailed(true);
        clearInterval(timer);
      }
    }, 500);
    return () => clearInterval(timer);
  }, [webglSupported]);

  return (
    <div className="relative w-full">
      {/* Smooth transition from deep wine into warm ivory stationery */}
      <div
        aria-hidden="true"
        className="h-16 w-full bg-gradient-to-b from-[#1a0b14] via-[#4a2634] to-[#f5f3e8]"
      />

      {!webglSupported || webglFailed ? (
        <WebGLFallbackCard />
      ) : (
        <DynamicLeInviteOpening
          id="the-opening"
          theme="light"
          fontFamily="var(--font-playfair), Georgia, 'Times New Roman', serif"
        />
      )}

      {/* Smooth transition back from warm ivory stationery into deep wine */}
      <div
        aria-hidden="true"
        className="h-20 w-full bg-gradient-to-b from-[#f5f3e8] via-[#4a2634] to-[#1a0b14]"
      />
    </div>
  );
}
