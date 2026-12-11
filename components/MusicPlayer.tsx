"use client";

import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  hasStarted: boolean;
}

export function MusicPlayer({
  isPlaying,
  onToggle,
  hasStarted,
}: MusicPlayerProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? "Pause background music" : "Play background music"}
      aria-pressed={isPlaying}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed right-4 top-4 z-50 flex cursor-pointer items-center gap-2.5 rounded-full border border-rose-200/25 bg-[#230e19]/80 px-3.5 py-2 text-xs font-medium text-[#fdf6ee] shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:border-rose-300/50 hover:bg-[#311323]/90 sm:right-6 sm:top-6"
    >
      <span className="relative flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-amber-200 text-[#1a0b14]">
        {isPlaying ? (
          <Pause className="size-3.5 fill-current" />
        ) : (
          <Play className="ml-0.5 size-3.5 fill-current" />
        )}
      </span>

      <span className="hidden items-center gap-1.5 sm:inline-flex">
        <Music className="size-3.5 text-rose-300" />
        <span>{isPlaying ? "Playing Our Song" : hasStarted ? "Music Paused" : "Play Song"}</span>
      </span>

      {isPlaying ? (
        <span className="flex items-end gap-[2px]" aria-hidden="true">
          <span className="h-2.5 w-[2px] animate-pulse rounded-full bg-rose-300" />
          <span className="h-3.5 w-[2px] animate-pulse rounded-full bg-amber-200 [animation-delay:150ms]" />
          <span className="h-2 w-[2px] animate-pulse rounded-full bg-rose-300 [animation-delay:300ms]" />
        </span>
      ) : (
        <span className="sm:hidden">
          {hasStarted ? (
            <VolumeX className="size-3.5 text-rose-200/80" />
          ) : (
            <Volume2 className="size-3.5 text-rose-200/80" />
          )}
        </span>
      )}
    </motion.button>
  );
}
