"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryPhoto } from "@/data/properties";
import {
  AmbientAudioPlayer,
  getAmbientTrackForIndex,
} from "@/lib/ambient-audio";

interface ReelLightboxModalProps {
  reels: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onBookVisit?: () => void;
}

export function ReelLightboxModal({
  reels,
  activeIndex,
  onClose,
  onChangeIndex,
}: ReelLightboxModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const playerRef = useRef<AmbientAudioPlayer | null>(null);

  const activeReel =
    activeIndex !== null ? reels[activeIndex] ?? null : null;
  const activeTrack =
    activeIndex !== null ? getAmbientTrackForIndex(activeIndex) : null;

  // Start/switch/stop ambient audio in sync with active reel
  useEffect(() => {
    if (!playerRef.current) {
      playerRef.current = new AmbientAudioPlayer();
    }
    const player = playerRef.current;

    if (activeReel && activeTrack) {
      player.start(activeTrack, 0.36);
    } else {
      player.stop();
    }

    return () => {
      player.stop();
    };
  }, [activeReel, activeTrack]);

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
      {activeReel && activeIndex !== null && (
        <motion.div
          data-lenis-prevent
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        >
          {/* Only the video itself — no container, no header, no footer */}
          <video
            key={activeReel.id}
            src={activeReel.src}
            poster={activeReel.poster}
            controls
            muted
            loop
            autoPlay
            playsInline
            onClick={(e) => e.stopPropagation()}
            className="max-h-[100dvh] max-w-[100vw] h-[100dvh] w-auto object-contain bg-black"
          />

          {/* Minimal floating close button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close video"
            className="fixed top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-white/20 text-white/90 flex items-center justify-center transition-colors backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Minimal floating prev/next controls */}
          {reels.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex - 1 + reels.length) % reels.length);
                }}
                aria-label="Previous video"
                className="fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-white/20 text-white/90 flex items-center justify-center transition-colors backdrop-blur-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex + 1) % reels.length);
                }}
                aria-label="Next video"
                className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-white/20 text-white/90 flex items-center justify-center transition-colors backdrop-blur-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
