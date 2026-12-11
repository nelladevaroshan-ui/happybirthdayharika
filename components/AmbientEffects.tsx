"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface HeartParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  phase: number;
  opacity: number;
  rotation: number;
  rotSpeed: number;
  kind: "heart" | "petal";
  color: string;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

const HEART_COLORS = [
  "rgba(244, 114, 182, 0.36)",
  "rgba(251, 182, 206, 0.28)",
  "rgba(253, 230, 138, 0.24)",
  "rgba(225, 29, 72, 0.26)",
];

const SPARKLE_COLORS = ["#f9a8d4", "#fde68a", "#fb7185", "#fff1f2"];

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  color: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(0, -s * 0.25, -s, -s * 0.25, -s, s * 0.3);
  ctx.bezierCurveTo(-s, s * 0.85, 0, s * 1.15, 0, s * 1.4);
  ctx.bezierCurveTo(0, s * 1.15, s, s * 0.85, s, s * 0.3);
  ctx.bezierCurveTo(s, -s * 0.25, 0, -s * 0.25, 0, s * 0.35);
  ctx.fill();
  ctx.restore();
}

function drawPetal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  color: string,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.36, size * 0.68, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function AmbientEffects() {
  const ambientRef = useRef<HTMLCanvasElement>(null);
  const sparkleRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = ambientRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 640 ? 14 : 24;
    const particles: HeartParticle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 9,
      speedY: 0.22 + Math.random() * 0.38,
      driftX: 0.35 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.4 + Math.random() * 0.5,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.008,
      kind: i % 3 === 0 ? "petal" : "heart",
      color: HEART_COLORS[i % HEART_COLORS.length],
    }));

    const tick = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y -= p.speedY;
        p.x += Math.sin(time * 0.0007 + p.phase) * 0.28 * p.driftX;
        p.rotation += p.rotSpeed;

        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 20;
        if (p.x > width + 30) p.x = -20;

        ctx.globalAlpha = p.opacity;
        if (p.kind === "heart") {
          drawHeart(ctx, p.x, p.y, p.size, p.rotation, p.color);
        } else {
          drawPetal(ctx, p.x, p.y, p.size, p.rotation, p.color);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  // Cursor sparkle trail on desktop (fine pointer only)
  useEffect(() => {
    if (reduceMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    const canvas = sparkleRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sparkles: SparkleParticle[] = [];
    let lastX = -999;
    let lastY = -999;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist < 10) return;
      lastX = e.clientX;
      lastY = e.clientY;
      for (let i = 0; i < 2; i++) {
        sparkles.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9 - 0.3,
          size: 1.4 + Math.random() * 2.2,
          life: 0,
          maxLife: 28 + Math.random() * 18,
          color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
        });
      }
      if (sparkles.length > 70) sparkles.splice(0, sparkles.length - 70);
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.life++;
        if (s.life >= s.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        const alpha = 1 - s.life / s.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = s.color;
        ctx.translate(s.x, s.y);
        ctx.beginPath();
        const r = s.size * (0.6 + alpha * 0.5);
        ctx.moveTo(0, -r * 1.8);
        ctx.lineTo(r * 0.45, -r * 0.45);
        ctx.lineTo(r * 1.8, 0);
        ctx.lineTo(r * 0.45, r * 0.45);
        ctx.lineTo(0, r * 1.8);
        ctx.lineTo(-r * 0.45, r * 0.45);
        ctx.lineTo(-r * 1.8, 0);
        ctx.lineTo(-r * 0.45, -r * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <>
      <canvas
        ref={ambientRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
      />
      <canvas
        ref={sparkleRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 hidden h-full w-full md:block"
      />
    </>
  );
}
