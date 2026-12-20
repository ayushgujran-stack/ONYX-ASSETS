"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { GalleryPhoto } from "@/data/properties";

function formatDuration(sec?: number): string {
  if (!sec || !Number.isFinite(sec)) return "Reel";
  const rounded = Math.max(1, Math.round(sec));
  const m = Math.floor(rounded / 60);
  const s = rounded % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

interface ReelCardProps {
  reel: GalleryPhoto;
  index: number;
  isPlaying: boolean;
  onHoverStart: (id: string) => void;
  onHoverEnd: (id: string) => void;
  onSelect: (index: number) => void;
  registerRef: (id: string, el: HTMLButtonElement | null) => void;
}

function ReelCard({
  reel,
  index,
  isPlaying,
  onHoverStart,
  onHoverEnd,
  onSelect,
  registerRef,
}: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isPlaying) {
      vid.play().catch(() => {
        // Autoplay may be blocked on strict power-saver devices; poster stays visible.
      });
    } else {
      vid.pause();
    }
  }, [isPlaying]);

  return (
    <button
      ref={(el) => registerRef(reel.id, el)}
      data-reel-id={reel.id}
      type="button"
      onMouseEnter={() => onHoverStart(reel.id)}
      onMouseLeave={() => onHoverEnd(reel.id)}
      onFocus={() => onHoverStart(reel.id)}
      onBlur={() => onHoverEnd(reel.id)}
      onClick={() => onSelect(index)}
      className="group relative shrink-0 snap-start w-[210px] sm:w-[235px] md:w-[250px] text-left focus:outline-none"
    >
      <div className="relative aspect-[9/16] w-full rounded-2xl overflow-hidden bg-[#141416] border border-black/10 shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-0.5">
        {/* Static poster frame — instant load, zero wasted bandwidth */}
        {reel.poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={reel.poster}
            alt={reel.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-[#232327] to-[#0f1012]" />
        )}

        {/* Muted looping preview — mounted only while active to cap mobile video decoders */}
        {isPlaying && (
          <video
            ref={videoRef}
            src={reel.src}
            poster={reel.poster}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Legible bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/15 pointer-events-none" />

        {/* Top duration pill */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.16em] text-[#dfc082]">
            {formatDuration(reel.durationSec)}
          </span>
          {isPlaying && (
            <span className="px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[9px] font-mono uppercase tracking-[0.14em] text-white/90">
              Preview
            </span>
          )}
        </div>

        {/* Center subtle play indicator */}
        <div
          className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
            isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          }`}
        >
          <span className="w-11 h-11 rounded-full bg-black/55 backdrop-blur-md border border-white/30 text-white flex items-center justify-center group-hover:bg-[#c5a059] group-hover:text-[#141416] group-hover:border-[#c5a059] transition-colors">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </span>
        </div>

        {/* Bottom caption */}
        <div className="absolute bottom-0 left-0 right-0 p-3.5 pointer-events-none">
          <p className="font-serif text-base text-white leading-snug line-clamp-2">
            {reel.title}
          </p>
          <span className="block text-[9px] font-mono uppercase tracking-[0.18em] text-white/70 mt-1">
            {reel.project}
          </span>
        </div>
      </div>
    </button>
  );
}

interface WalkthroughReelsStripProps {
  reels: GalleryPhoto[];
  onSelectReel: (index: number) => void;
}

export function WalkthroughReelsStrip({
  reels,
  onSelectReel,
}: WalkthroughReelsStripProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [inViewIds, setInViewIds] = useState<string[]>([]);
  const [isTouchViewport, setIsTouchViewport] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (max-width: 767px)");
    const update = () => setIsTouchViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // On touch/mobile viewports, autoplay only up to 2 centered cards in view
  useEffect(() => {
    if (!isTouchViewport || !trackRef.current) {
      return;
    }

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.reelId;
          if (!id) continue;
          ratios.set(id, entry.intersectionRatio);
        }
        const sorted = Array.from(ratios.entries())
          .filter(([, r]) => r >= 0.72)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 2)
          .map(([id]) => id);
        setInViewIds(sorted);
      },
      {
        root: trackRef.current,
        threshold: [0, 0.5, 0.75, 0.95],
      }
    );

    cardRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isTouchViewport, reels]);

  const registerRef = (id: string, el: HTMLButtonElement | null) => {
    if (el) cardRefs.current.set(id, el);
    else cardRefs.current.delete(id);
  };

  const scrollTrack = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  if (reels.length === 0) return null;

  return (
    <div className="mb-14 pb-12 border-b border-dashed border-black/15">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#9c8052] block mb-1.5">
            (INTERIOR WALKTHROUGHS)
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#141416]">
            Walkthrough{" "}
            <span className="italic font-normal text-[#9c8052]">Reels</span>{" "}
            <span className="text-sm font-mono text-black/40 ml-1">
              ({reels.length})
            </span>
          </h2>
          <p className="text-xs text-[#6f6f68] mt-1">
            Hover or swipe to preview silently — tap any reel to view full 9:16 walkthrough.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollTrack("left")}
            aria-label="Scroll reels left"
            className="w-10 h-10 rounded-full border border-black/15 bg-white/80 hover:bg-[#141416] hover:text-white hover:border-[#141416] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack("right")}
            aria-label="Scroll reels right"
            className="w-10 h-10 rounded-full border border-black/15 bg-white/80 hover:bg-[#141416] hover:text-white hover:border-[#141416] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-2 -mx-2 px-2"
      >
        {reels.map((reel, idx) => {
          const isPlaying = isTouchViewport
            ? inViewIds.includes(reel.id)
            : hoveredId === reel.id;
          return (
            <ReelCard
              key={reel.id}
              reel={reel}
              index={idx}
              isPlaying={isPlaying}
              onHoverStart={(id) => setHoveredId(id)}
              onHoverEnd={(id) =>
                setHoveredId((curr) => (curr === id ? null : curr))
              }
              onSelect={onSelectReel}
              registerRef={registerRef}
            />
          );
        })}
      </div>
    </div>
  );
}
