"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Volume2,
  VolumeX,
  ArrowUpRight,
} from "lucide-react";
import type { GalleryPhoto } from "@/data/properties";
import {
  AmbientAudioPlayer,
  getAmbientTrackForIndex,
} from "@/lib/ambient-audio";

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface ReelLightboxModalProps {
  reels: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onBookVisit: () => void;
}

export function ReelLightboxModal({
  reels,
  activeIndex,
  onClose,
  onChangeIndex,
  onBookVisit,
}: ReelLightboxModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [ambientMuted, setAmbientMuted] = useState(false);
  const playerRef = useRef<AmbientAudioPlayer | null>(null);

  const activeReel =
    activeIndex !== null ? reels[activeIndex] ?? null : null;
  const activeTrack =
    activeIndex !== null ? getAmbientTrackForIndex(activeIndex) : null;

  // Start/switch/stop ambient audio in sync with active reel & mute toggle
  useEffect(() => {
    if (!playerRef.current) {
      playerRef.current = new AmbientAudioPlayer();
    }
    const player = playerRef.current;

    if (activeReel && activeTrack && !ambientMuted) {
      player.start(activeTrack, 0.36);
    } else {
      player.stop();
    }

    return () => {
      player.stop();
    };
  }, [activeReel, activeTrack, ambientMuted]);

  // Keyboard navigation
  useEffect(() => {
    if (activeIndex === null || reels.length === 0) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight")
        onChangeIndex((activeIndex + 1) % reels.length);
      else if (e.key === "ArrowLeft")
        onChangeIndex((activeIndex - 1 + reels.length) % reels.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, reels.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {activeReel && activeIndex !== null && activeTrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0d0e10]/94 backdrop-blur-xl"
          />

          <motion.div
            data-lenis-prevent
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: EXPO_OUT }}
            className="relative z-10 w-full max-w-4xl flex flex-col gap-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#c5a059]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {activeReel.project} • {activeReel.location}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-light truncate">
                  {activeReel.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setAmbientMuted((m) => !m)}
                  aria-label={
                    ambientMuted ? "Unmute ambient sound" : "Mute ambient sound"
                  }
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-[10px] font-mono uppercase tracking-[0.14em] transition-colors"
                >
                  {ambientMuted ? (
                    <VolumeX className="w-3.5 h-3.5 text-white/60" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 text-[#c5a059]" />
                  )}
                  <span className="hidden sm:inline">
                    {ambientMuted ? "Sound Off" : activeTrack.name}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close reel"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Pure 9:16 Muted Video — No Outer Container */}
            <div className="relative flex items-center justify-center">
              <video
                key={activeReel.id}
                src={activeReel.src}
                poster={activeReel.poster}
                controls
                muted
                loop
                autoPlay
                playsInline
                className="aspect-[9/16] h-[72vh] max-h-[760px] w-auto rounded-2xl overflow-hidden object-cover bg-black"
              />

              {reels.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + reels.length) % reels.length)
                    }
                    aria-label="Previous reel"
                    className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-[#c5a059] hover:text-[#141416] text-white border border-white/15 flex items-center justify-center transition-colors z-10"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex + 1) % reels.length)
                    }
                    aria-label="Next reel"
                    className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-[#c5a059] hover:text-[#141416] text-white border border-white/15 flex items-center justify-center transition-colors z-10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-white/60">
              <span>
                Reel {String(activeIndex + 1).padStart(2, "0")} of{" "}
                {String(reels.length).padStart(2, "0")} • {activeTrack.mood}
              </span>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookVisit();
                }}
                className="px-6 py-2.5 rounded-full bg-[#c5a059] text-[#141416] font-semibold uppercase tracking-widest hover:bg-white transition-colors flex items-center gap-2"
              >
                <span>Book Private Viewing</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
