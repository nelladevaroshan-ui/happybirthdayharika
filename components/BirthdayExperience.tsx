"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { AmbientEffects } from "@/components/AmbientEffects";
import { FinalSection } from "@/components/FinalSection";
import { GreetingCardSection } from "@/components/GreetingCardSection";
import { IntroGate } from "@/components/IntroGate";
import { LoveLetterSection } from "@/components/LoveLetterSection";
import { MakeAWishSection } from "@/components/MakeAWishSection";
import { MusicPlayer } from "@/components/MusicPlayer";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { SmoothScroll, smoothScrollTo } from "@/components/SmoothScroll";
import { FanGallery } from "@/components/ui/fan-gallery";
import { GALLERY_ONE_PHOTOS, GALLERY_TWO_PHOTOS } from "@/lib/photos";

export function BirthdayExperience() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [hasBegun, setHasBegun] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const startAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.volume = 0.65;
      await audio.play();
      setIsPlaying(true);
    } catch {
      // Autoplay or empty audio blocked gracefully without console errors
      setIsPlaying(false);
    }
  }, []);

  const toggleAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    try {
      audio.volume = 0.65;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  const handleBegin = useCallback(() => {
    setHasBegun(true);
    void startAudio();
    smoothScrollTo("#the-opening");
  }, [startAudio]);

  const handleReplay = useCallback(() => {
    smoothScrollTo(0);
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#1a0b14] text-[#fdf6ee] selection:bg-rose-400/30 selection:text-white">
      <SmoothScroll />
      <ScrollProgressBar />
      <AmbientEffects />

      {/* Subtle film grain overlay across the dark wine sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.035] mix-blend-overlay bg-grain"
      />

      {/* Persistent background audio element */}
      <audio
        ref={audioRef}
        src="/music/song.mp3"
        loop
        preload="metadata"
        aria-hidden="true"
      />

      {/* Fixed Music Toggle */}
      <MusicPlayer
        isPlaying={isPlaying}
        onToggle={toggleAudio}
        hasStarted={hasBegun}
      />

      <main>
        {/* Section 0: Intro Gate */}
        <IntroGate hasBegun={hasBegun} onBegin={handleBegin} />

        {/* Section 1: Scroll-to-Unwrap 3D Greeting Card */}
        <GreetingCardSection />

        {/* Section 2: The Love Letter */}
        <LoveLetterSection />

        {/* Section 3: Photo Gallery 1 — Our Beautiful Memories */}
        <FanGallery
          eyebrow="Our Beautiful Memories"
          title={
            <>
              Every moment with you
              <br />
              is precious
            </>
          }
          subtitle="Drag, swipe, or tap a memory to bring it closer"
          cards={GALLERY_ONE_PHOTOS}
        />

        {/* Editorial Divider between Galleries */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center bg-[#1a0b14] px-6 py-4"
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-rose-300/35 to-transparent sm:w-32" />
          <Sparkles className="mx-4 size-4 text-amber-200/70" />
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-rose-300/35 to-transparent sm:w-32" />
        </div>

        {/* Section 4: Photo Gallery 2 — More of Us */}
        <FanGallery
          eyebrow="More of Us"
          title={
            <>
              More of my
              <br />
              favourite person
            </>
          }
          subtitle="Side by side, always my favourite place to be"
          cards={GALLERY_TWO_PHOTOS}
          interval={4000}
        />

        {/* Section 5: Make a Wish + 6 Reasons Why I Love You */}
        <MakeAWishSection />
      </main>

      {/* Section 6: Final Screen + Replay + Footer */}
      <FinalSection onReplay={handleReplay} />
    </div>
  );
}
