"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Building2,
  Compass,
  MapPin,
} from "lucide-react";
import {
  ALL_PORTFOLIO,
  PILLARS,
  Property,
  UPCOMING_CONCEPTS,
  type UpcomingConcept,
} from "@/data/properties";
import type { PillarItem } from "@/lib/cms-defaults";
import { MaskedWords } from "@/components/ui/motion-primitives";
import { ConcreteTexture } from "@/components/ui/ConcreteTexture";

interface UpcomingSectionProps {
  properties?: Property[];
  pillars?: PillarItem[];
  upcomingConcepts?: UpcomingConcept[];
  onSelectProperty?: (property: Property) => void;
  onOpenBookVisit: () => void;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const OFFERING_ICONS = [ShieldCheck, Sparkles, Building2, Compass];

export function UpcomingSection({
  properties,
  pillars,
  upcomingConcepts,
  onSelectProperty,
  onOpenBookVisit,
}: UpcomingSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const portfolioList = properties && properties.length > 0 ? properties : ALL_PORTFOLIO;
  const pillarList = pillars && pillars.length > 0 ? pillars : PILLARS;
  const conceptList =
    upcomingConcepts && upcomingConcepts.length > 0
      ? upcomingConcepts
      : UPCOMING_CONCEPTS;

  return (
    <section
      id="offers"
      className="py-24 md:py-36 bg-[#121316] text-[#fffdf1] border-t border-white/10 relative overflow-clip"
    >
      {/* Tadao Ando architectural poured concrete texture — dark obsidian variant */}
      <ConcreteTexture variant="dark" />

      <div className="max-w-[1720px] mx-auto px-6 md:px-12 relative z-10 space-y-20">
        {/* Heading — What Onyx Offers */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-16">
            <div>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: EXPO_OUT }}
                className="text-xs font-mono tracking-[0.25em] text-[#dfc082] uppercase block mb-3"
              >
                THE ONYX STANDARD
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
                View All Projects
              </Link>
            </motion.div>
          </div>

          {/* 4 Core Onyx Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillarList.map((pillar, idx) => {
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

        {/* Compact Future Launches Strip — Aura by Onyx & Aurora by Onyx */}
        <div className="pt-14 border-t border-dashed border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-mono tracking-[0.22em] text-[#dfc082] uppercase block mb-2">
                FUTURE LAUNCHES
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif text-white font-light">
                Upcoming Horizon Developments
              </h3>
            </div>
            <Link
              href="/estates?status=future"
              className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#dfc082] hover:text-white transition-colors"
            >
              <span>View Future Launches</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {conceptList.map((concept) => {
              const matchedProp = portfolioList.find((p) => p.id === concept.id);
              return (
                <div
                  key={concept.id}
                  onClick={() => {
                    if (matchedProp && onSelectProperty) {
                      onSelectProperty(matchedProp);
                    } else {
                      onOpenBookVisit();
                    }
                  }}
                  className="group cursor-pointer rounded-2xl bg-[#1c1d22] border border-white/10 hover:border-[#dfc082]/40 transition-all duration-400 p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 shadow-lg"
                >
                  <div className="relative w-full sm:w-44 aspect-[16/10] sm:h-32 rounded-xl overflow-hidden bg-black/40 shrink-0">
                    <Image
                      src={concept.image}
                      alt={concept.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 180px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-2 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#dfc082]/15 border border-[#dfc082]/30 text-[10px] font-mono uppercase tracking-wider text-[#dfc082]">
                        {concept.status}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-white/50 truncate">
                        <MapPin className="w-3 h-3 text-[#dfc082] shrink-0" />
                        {concept.location}
                      </span>
                    </div>

                    <h4 className="font-serif text-2xl text-white group-hover:text-[#dfc082] transition-colors">
                      {concept.name}
                    </h4>

                    <p className="text-xs text-white/65 font-light line-clamp-2">
                      {concept.description}
                    </p>
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-[#dfc082] shrink-0 hidden sm:block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
