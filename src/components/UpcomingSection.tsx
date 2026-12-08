"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Sparkles, Building2, Compass } from "lucide-react";
import { PILLARS } from "@/data/properties";
import { MaskedWords } from "@/components/ui/motion-primitives";
import { ConcreteTexture } from "@/components/ui/ConcreteTexture";

interface UpcomingSectionProps {
  onOpenBookVisit: () => void;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const OFFERING_ICONS = [ShieldCheck, Sparkles, Building2, Compass];

export function UpcomingSection({ onOpenBookVisit }: UpcomingSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="offers"
      className="py-24 md:py-36 bg-[#121316] text-[#fffdf1] border-t border-white/10 relative overflow-clip"
    >
      {/* Tadao Ando architectural poured concrete texture — dark obsidian variant */}
      <ConcreteTexture variant="dark" />

      <div className="max-w-[1720px] mx-auto px-6 md:px-12 relative z-10">
        {/* Heading — What Onyx Offers */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-20">
          <div>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EXPO_OUT }}
              className="text-xs font-mono tracking-[0.25em] text-[#dfc082] uppercase block mb-3"
            >
              (THE ONYX STANDARD)
            </motion.span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-white font-light tracking-tight">
              <MaskedWords
                segments={[
                  { text: "What Onyx " },
                  {
                    text: "Offers",
                    className: "italic font-normal text-[#dfc082]",
                  },
                ]}
              />
            </h2>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EXPO_OUT }}
            className="flex flex-wrap items-center gap-3"
          >
            <button
              onClick={onOpenBookVisit}
              className="group px-7 py-3.5 rounded-full bg-[#dfc082] text-[#141416] hover:bg-white text-xs font-mono uppercase tracking-widest transition-all duration-300 flex items-center gap-2 font-medium"
            >
              <span>Schedule Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <Link
              href="/estates"
              className="px-6 py-3.5 rounded-full border border-white/15 hover:border-[#dfc082] text-white text-xs font-mono uppercase tracking-widest transition-colors"
            >
              View All Estates
            </Link>
          </motion.div>
        </div>

        {/* 4 Core Onyx Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = OFFERING_ICONS[idx % OFFERING_ICONS.length];
            return (
              <motion.div
                key={pillar.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: EXPO_OUT }}
                className="group rounded-2xl bg-[#1c1d22] border border-white/10 p-7 sm:p-8 flex flex-col justify-between gap-8 hover:border-[#dfc082]/40 transition-all duration-500 shadow-xl"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono tracking-[0.25em] text-[#dfc082]">
                      ({pillar.number})
                    </span>
                    <div className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#dfc082] group-hover:bg-[#dfc082] group-hover:text-[#141416] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl text-white font-normal group-hover:text-[#dfc082] transition-colors leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/50">
                      {pillar.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-white/75 font-light leading-relaxed border-t border-white/10 pt-5">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
