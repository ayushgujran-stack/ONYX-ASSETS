"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar, ShieldCheck, MapPin } from "lucide-react";
import { ALL_PORTFOLIO, ProjectPhase, Property } from "@/data/properties";
import { MaskedWords, SlidingImage } from "@/components/ui/motion-primitives";
import { ConcreteTexture } from "@/components/ui/ConcreteTexture";

interface OngoingSectionProps {
  properties?: Property[];
  onSelectProperty: (property: Property) => void;
  onOpenBookVisit: () => void;
}

type FilterOption = "all" | ProjectPhase;

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const PHASE_TABS: { key: FilterOption; label: string }[] = [
  { key: "all", label: "All Homes" },
  { key: "ongoing", label: "Ongoing" },
  { key: "completed", label: "Completed" },
  { key: "pre-launch", label: "Pre-Launch" },
  { key: "future", label: "Future" },
];

export function OngoingSection({
  properties,
  onSelectProperty,
  onOpenBookVisit,
}: OngoingSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phaseFilter, setPhaseFilter] = useState<FilterOption>("all");

  const sourceList = properties && properties.length > 0 ? properties : ALL_PORTFOLIO;

  const visibleTabs = useMemo(
    () =>
      PHASE_TABS.filter(
        (t) =>
          t.key !== "future" ||
          sourceList.some((p) => p.projectPhase === "future")
      ),
    [sourceList]
  );

  const visibleProperties = useMemo(() => {
    if (phaseFilter === "all") return sourceList;
    return sourceList.filter((p) => p.projectPhase === phaseFilter);
  }, [phaseFilter, sourceList]);

  return (
    <section
      id="ongoing"
      className="py-24 md:py-36 bg-[#fffdf1] border-t border-dashed border-black/12 relative overflow-clip"
    >
      {/* Poured concrete grain — light cream surface */}
      <ConcreteTexture variant="light" />

      <div className="max-w-[1720px] mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EXPO_OUT }}
              className="text-xs font-mono tracking-[0.25em] text-[#9c8052] uppercase block mb-3"
            >
              CURATED PORTFOLIO
            </motion.span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-[#141416] font-light tracking-tight">
              <MaskedWords
                segments={[
                  { text: "Onyx " },
                  {
                    text: "Homes",
                    className: "italic font-normal text-[#9c8052]",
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
            className="flex items-center gap-6"
          >
            <Link
              href="/estates"
              className="group inline-flex items-center gap-2 pb-1.5 border-b border-black/25 text-xs font-mono uppercase tracking-[0.2em] text-[#141416] hover:text-[#9c8052] hover:border-[#9c8052] transition-colors"
            >
              <span>Explore Onyx Homes ({sourceList.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Phase Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-4 mb-12 border-b border-dashed border-black/12">
          {visibleTabs.map((tab) => {
            const isActive = phaseFilter === tab.key;
            const count =
              tab.key === "all"
                ? sourceList.length
                : sourceList.filter((p) => p.projectPhase === tab.key).length;
            return (
              <button
                key={tab.key}
                onClick={() => setPhaseFilter(tab.key)}
                className={`relative px-5 py-3 rounded-full text-xs font-mono uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-300 shrink-0 ${
                  isActive
                    ? "text-white"
                    : "text-[#97968d] hover:text-[#141416] bg-black/[0.03]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="home-portfolio-pill"
                    transition={{ duration: 0.45, ease: EXPO_OUT }}
                    className="absolute inset-0 rounded-full bg-[#141416] shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-[#dfc082]" : "text-black/35"
                    }`}
                  >
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* All Properties Showcase — Smooth SlidingImage + Motion Reveals */}
        <div className="divide-y divide-dashed divide-black/12">
          {visibleProperties.map((property, idx) => {
            const isReversed = idx % 2 === 1;
            const dotColor =
              property.projectPhase === "completed"
                ? "bg-[#9c8052]"
                : property.projectPhase === "pre-launch"
                  ? "bg-amber-500 animate-pulse"
                  : property.projectPhase === "future"
                    ? "bg-sky-500"
                    : "bg-emerald-500 animate-pulse";

            return (
              <motion.div
                key={property.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: EXPO_OUT }}
                className={`grid grid-cols-12 gap-3.5 sm:gap-8 lg:gap-16 items-start lg:items-center ${
                  idx === 0 ? "pb-12 md:pb-24" : "py-12 md:py-24"
                } ${idx === visibleProperties.length - 1 ? "!pb-0" : ""}`}
              >
                {/* Architectural Elevation (7 Cols mobile & desktop for big visual impact) */}
                <div
                  onClick={() => onSelectProperty(property)}
                  className={`col-span-7 lg:col-span-7 relative group cursor-pointer ${
                    isReversed ? "order-2" : "order-1"
                  }`}
                >
                  <SlidingImage
                    src={property.image}
                    alt={property.name}
                    direction={isReversed ? "right" : "left"}
                    className="aspect-[4/3] sm:aspect-[16/10] rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl border border-black/8"
                    sizes="(max-width: 1024px) 58vw, 58vw"
                  />

                  {/* Verified Status Tag (desktop/tablet) */}
                  <div className="hidden sm:flex absolute top-4 left-4 z-20 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-mono uppercase tracking-widest text-[#141416] shadow-md border border-black/5 items-center gap-1.5 max-w-[90%]">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
                    <span className="truncate">
                      {property.status} • {property.totalUnits || "Udupi"}
                    </span>
                  </div>
                </div>

                {/* Spec Matrix & Direct CTAs (5 Cols mobile & desktop) */}
                <div
                  onClick={() => onSelectProperty(property)}
                  className={`col-span-5 lg:col-span-5 space-y-2 sm:space-y-5 lg:space-y-6 cursor-pointer sm:cursor-default ${
                    isReversed ? "order-1" : "order-2"
                  }`}
                >
                  <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#9c8052] border-b border-dashed border-black/15 pb-3">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{property.location}</span>
                  </div>

                  <h3 className="text-lg sm:text-4xl lg:text-5xl font-serif text-[#141416] font-light leading-tight">
                    {property.name}
                  </h3>

                  {/* Concise 3-Point Summary on Mobile (Tap to open detailed overview) */}
                  <ul className="sm:hidden space-y-1.5 text-[11px] font-mono text-[#2c2b2f]">
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9c8052] shrink-0" />
                      <span className="truncate">
                        {property.location.split(",")[0].split("(")[0].trim()}
                      </span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`} />
                      <span className="truncate">{property.status}</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#141416] shrink-0" />
                      <span className="truncate">
                        {property.units?.match(/[\d,&\s]+BHK/i)?.[0]?.trim() || "Apartments"}
                      </span>
                    </li>
                  </ul>

                  <div className="sm:hidden pt-1 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#9c8052] font-semibold">
                    <span>Overview</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>

                  <p className="hidden sm:block text-sm lg:text-base text-[#97968d] font-light leading-relaxed">
                    {property.description}
                  </p>

                  {/* 3-Metric Hairline Strip (Desktop / Tablet) */}
                  <div className="hidden sm:grid grid-cols-3 gap-4 py-4 border-y border-black/10">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#97968d]">
                        Typology
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-[#141416] mt-1 leading-tight">
                        {property.units || "Luxury Suites"}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#97968d]">
                        Possession
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-[#9c8052] mt-1 leading-tight">
                        {property.possession?.split("•")[0]?.trim() || property.status}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#97968d]">
                        Scale
                      </div>
                      <div className="text-xs sm:text-sm font-medium text-[#141416] mt-1 flex items-center gap-1 leading-tight">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{property.area?.split("SBA")[0]?.trim() || "Verified"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons (Desktop / Tablet) */}
                  <div className="hidden sm:flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => onSelectProperty(property)}
                      className="group px-7 py-3.5 rounded bg-[#141416] text-white text-xs font-mono uppercase tracking-widest hover:bg-[#9c8052] transition-colors shadow-md flex items-center gap-2"
                    >
                      <span>Inspect Residence</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <button
                      onClick={onOpenBookVisit}
                      className="px-6 py-3.5 rounded border border-[rgba(20,20,22,0.18)] border-dashed bg-white text-[#141416] hover:border-[#141416] text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-2"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#9c8052]" />
                      <span>Book Site Visit</span>
                    </button>

                    <Link
                      href={`/estates/${property.id}`}
                      className="px-4 py-3.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#97968d] hover:text-[#9c8052] transition-colors"
                    >
                      Dossier →
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
