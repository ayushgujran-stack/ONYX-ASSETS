"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, ShieldCheck, Calendar } from "lucide-react";
import {
  ALL_PORTFOLIO,
  ProjectPhase,
  Property,
  UPCOMING_CONCEPTS,
  type UpcomingConcept,
} from "@/data/properties";
import {
  MaskedWords,
  ScrubbedText,
  SlidingImage,
} from "@/components/ui/motion-primitives";
import { ConcreteTexture } from "@/components/ui/ConcreteTexture";

interface PortfolioGridProps {
  properties?: Property[];
  upcomingConcepts?: UpcomingConcept[];
  onSelectProperty: (p: Property) => void;
  onOpenBookVisit: () => void;
}

type StatusFilter = "all" | ProjectPhase;
type TypeFilter = "all" | "tower" | "riverfront" | "suite";

const STATUS_FILTERS: { key: StatusFilter; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "ongoing", label: "Ongoing Projects" },
  { key: "completed", label: "Completed Projects" },
  { key: "pre-launch", label: "Pre-Launch" },
  { key: "future", label: "Future Launches" },
];

const TYPE_FILTERS: { key: TypeFilter; label: string }[] = [
  { key: "all", label: "All Types" },
  { key: "tower", label: "Luxury Towers" },
  { key: "riverfront", label: "Riverfront Residences" },
  { key: "suite", label: "Signature Suites" },
];

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function PortfolioGrid({
  properties: cmsProperties,
  upcomingConcepts: cmsConcepts,
  onSelectProperty,
  onOpenBookVisit,
}: PortfolioGridProps) {
  const portfolioList =
    cmsProperties && cmsProperties.length > 0 ? cmsProperties : ALL_PORTFOLIO;
  const conceptsList =
    cmsConcepts && cmsConcepts.length > 0 ? cmsConcepts : UPCOMING_CONCEPTS;
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");

  // Read optional status deep-link (?status=ongoing|completed|pre-launch|future)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramStatus = params.get("status") as StatusFilter | null;
    if (
      paramStatus &&
      (paramStatus === "ongoing" ||
        paramStatus === "completed" ||
        paramStatus === "pre-launch" ||
        paramStatus === "future")
    ) {
      requestAnimationFrame(() => setStatusFilter(paramStatus));
    }
  }, []);

  const futureExtras = useMemo(
    () =>
      conceptsList.filter((c) => !portfolioList.some((p) => p.id === c.id)),
    [conceptsList, portfolioList]
  );

  // Filtered master portfolio (Future Launches also surfaces Aura + Aurora + any future properties)
  const matchingProperties = useMemo(() => {
    return portfolioList.filter((p) => {
      const matchStatus =
        statusFilter === "all"
          ? true
          : statusFilter === "future"
            ? p.projectPhase === "pre-launch" || p.projectPhase === "future"
            : p.projectPhase === statusFilter;
      const matchType = typeFilter === "all" || p.category === typeFilter;
      return matchStatus && matchType;
    });
  }, [statusFilter, typeFilter, portfolioList]);

  const totalMatches =
    statusFilter === "future"
      ? matchingProperties.length + (typeFilter === "all" ? futureExtras.length : 0)
      : matchingProperties.length;

  const scrollToRail = () => {
    const el = document.getElementById("portfolio");
    if (!el) return;
    if (el.getBoundingClientRect().top < 80) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -72, duration: 0.7 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div id="portfolio" className="relative bg-[#fffdf1]">
      {/* Poured concrete grain — light variant, cream surface */}
      <ConcreteTexture variant="light" />

      {/* ─── Sticky Architectural Status & Typology Rail ─── */}
      <div className="sticky top-[68px] md:top-[72px] z-30 bg-[#fffdf1]/95 backdrop-blur-xl border-y border-black/10 transition-colors">
        <div className="max-w-[1720px] mx-auto px-6 md:px-12 py-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          {/* Primary Client Status Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 xl:pb-0">
            {STATUS_FILTERS.map((f) => {
              const isActive = statusFilter === f.key;
              const count =
                f.key === "all"
                  ? portfolioList.length
                  : f.key === "future"
                    ? portfolioList.filter(
                        (p) =>
                          p.projectPhase === "pre-launch" ||
                          p.projectPhase === "future"
                      ).length + futureExtras.length
                    : portfolioList.filter((p) => p.projectPhase === f.key)
                        .length;

              return (
                <button
                  key={f.key}
                  onClick={() => {
                    setStatusFilter(f.key);
                    scrollToRail();
                  }}
                  className={`relative px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-300 shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-[#97968d] hover:text-[#141416]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="estates-sticky-pill"
                      transition={{ duration: 0.4, ease: EXPO_OUT }}
                      className="absolute inset-0 rounded bg-[#141416] shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{f.label}</span>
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

          {/* Compact Typology Selector */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0">
            {TYPE_FILTERS.map((t) => (
              <button
                key={t.key}
                onClick={() => {
                  setTypeFilter(t.key);
                  scrollToRail();
                }}
                className={`px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.16em] whitespace-nowrap border transition-all duration-300 shrink-0 ${
                  typeFilter === t.key
                    ? "bg-[#9c8052] text-white border-[#9c8052]"
                    : "bg-transparent text-[#97968d] border-black/12 hover:border-[#141416] hover:text-[#141416]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Editorial Chapter Content ─── */}
      <div className="relative z-10">
      {totalMatches === 0 ? (
        <HorizonBriefingChapter
          statusFilter={statusFilter}
          onBookVisit={onOpenBookVisit}
          onReset={() => {
            setStatusFilter("all");
            setTypeFilter("all");
          }}
        />
      ) : (
        <div className="divide-y divide-black/6">
          {matchingProperties.map((property, idx) => {
            const isAltBg = idx % 2 === 1;
            const reversed = idx % 2 === 1;
            const chapterNumber = String(idx + 1).padStart(2, "0");

            return (
              <EditorialPropertySpread
                key={property.id}
                property={property}
                chapterNumber={chapterNumber}
                reversed={reversed}
                altBackground={isAltBg}
                onSelect={onSelectProperty}
                onBook={onOpenBookVisit}
              />
            );
          })}

          {statusFilter === "future" &&
            typeFilter === "all" &&
            futureExtras.map((concept) => (
              <section
                key={concept.id}
                className="py-20 md:py-28 bg-[#fffdf1] relative overflow-clip"
              >
                <div className="max-w-[1720px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  <div className="lg:col-span-7">
                    <SlidingImage
                      src={concept.image}
                      alt={concept.name}
                      direction="right"
                      className="aspect-[16/10] rounded-2xl shadow-xl"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                  <div className="lg:col-span-5 space-y-6">
                    <div className="flex items-baseline justify-between border-b border-dashed border-black/15 pb-4">
                      <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9c8052]">
                        {concept.location}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#141416] text-[#dfc082] text-[10px] font-mono uppercase tracking-wider">
                        {concept.status}
                      </span>
                    </div>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#141416] font-light leading-[1.02]">
                      {concept.name}
                    </h2>
                    <p className="text-sm sm:text-base text-[#97968d] font-light leading-relaxed">
                      {concept.description}
                    </p>
                    <button
                      onClick={onOpenBookVisit}
                      className="px-7 py-3.5 rounded bg-[#141416] text-white text-xs font-mono uppercase tracking-widest hover:bg-[#9c8052] transition-colors shadow-md inline-flex items-center gap-2"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Register Early Interest</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </section>
            ))}

          {(statusFilter === "completed" || statusFilter === "all") && (
            <section className="py-16 md:py-20 bg-[#dcd9c8]/60 border-t border-black/10">
              <div className="max-w-[1720px] mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#9c8052] block">
                    VILLA HERITAGE PORTFOLIO
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif font-light text-[#141416]">
                    Over 50 Completed Villas Across Coastal Karnataka
                  </h3>
                  <p className="text-sm text-[#2c2b2f]/75 font-light">
                    In addition to our 5 signature apartment developments, Onyx Assets LLP has delivered 50+ bespoke independent villas. Archival villa photography is being added to our Visual Gallery.
                  </p>
                </div>
                <Link
                  href="/gallery"
                  className="shrink-0 px-7 py-3.5 rounded bg-[#141416] text-white text-xs font-mono uppercase tracking-widest hover:bg-[#9c8052] transition-colors shadow-md inline-flex items-center gap-2"
                >
                  <span>Visit Gallery</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>
          )}
        </div>
      )}
      </div>{/* /relative z-10 */}
    </div>
  );
}

// ─── Single Property Editorial Spread (FindRealEstate Layout) ───────
function EditorialPropertySpread({
  property,
  chapterNumber,
  reversed,
  altBackground,
  onSelect,
  onBook,
}: {
  property: Property;
  chapterNumber: string;
  reversed: boolean;
  altBackground: boolean;
  onSelect: (p: Property) => void;
  onBook: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className={`py-24 md:py-36 relative overflow-clip ${
        altBackground ? "bg-[#dcd9c8]" : "bg-[#fffdf1]"
      }`}
    >
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-12 gap-3.5 sm:gap-8 lg:gap-16 items-start lg:items-center">
          {/* Architectural Photograph Spread (7 Cols mobile & desktop) */}
          <div
            onClick={() => onSelect(property)}
            className={`col-span-7 lg:col-span-7 cursor-pointer group relative ${
              reversed ? "order-2" : "order-1"
            }`}
          >
            <SlidingImage
              src={property.image}
              alt={property.name}
              direction={reversed ? "right" : "left"}
              className="aspect-[4/3] sm:aspect-[16/10] rounded-xl sm:rounded-2xl shadow-xl"
              sizes="(max-width: 1024px) 58vw, 58vw"
            />
          </div>

          {/* Editorial Copy & Spec Matrix (5 Cols mobile & desktop) */}
          <div
            onClick={() => onSelect(property)}
            className={`col-span-5 lg:col-span-5 space-y-2 sm:space-y-5 lg:space-y-7 cursor-pointer sm:cursor-default ${
              reversed ? "order-1" : "order-2"
            }`}
          >
            {/* Single-line Location + Subtle Chapter Index (Desktop/Tablet) */}
            <div className="hidden sm:flex items-baseline justify-between border-b border-dashed border-black/15 pb-4 gap-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9c8052] truncate">
                {property.location}
              </span>
              <span className="font-serif text-5xl lg:text-6xl font-light text-black/15 leading-none select-none shrink-0">
                {chapterNumber}
              </span>
            </div>

            {/* Masked Editorial Serif Title */}
            <h2 className="text-lg sm:text-5xl lg:text-6xl font-serif text-[#141416] font-light leading-[1.06] tracking-tight">
              <MaskedWords segments={[{ text: property.name }]} />
            </h2>

            {/* Concise 3-Point Summary on Mobile */}
            <ul className="sm:hidden space-y-1.5 text-[11px] font-mono text-[#2c2b2f]">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9c8052] shrink-0" />
                <span className="truncate">
                  {property.location.split(",")[0].split("(")[0].trim()}
                </span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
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

            {/* Scroll-Scrubbed Architectural Statement (Desktop/Tablet) */}
            <div className="hidden sm:block">
              <ScrubbedText
                segments={[{ text: property.description }]}
                className="text-sm sm:text-base text-[#97968d] font-light leading-relaxed"
              />
            </div>

            {/* Clean 3-Metric Hairline Strip (Desktop/Tablet) */}
            <div className="hidden sm:grid grid-cols-3 gap-4 py-4 border-y border-black/10">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#97968d]">
                  Typology
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#141416] mt-1 leading-tight">
                  {property.units || "Signature Home"}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#97968d]">
                  Area
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#141416] mt-1 leading-tight">
                  {property.area || "Bespoke"}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#97968d]">
                  Status
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#9c8052] mt-1 leading-tight">
                  {property.status}
                </div>
              </div>
            </div>

            {/* Editorial Action Row (Desktop/Tablet) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EXPO_OUT }}
              className="hidden sm:flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                onClick={() => onSelect(property)}
                className="group px-7 py-3.5 rounded bg-[#141416] text-white text-xs font-mono uppercase tracking-widest hover:bg-[#9c8052] transition-colors shadow-md flex items-center gap-2"
              >
                <span>Inspect Residence</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <Link
                href={`/estates/${property.id}`}
                className="px-6 py-3.5 rounded border border-[rgba(20,20,22,0.18)] border-dashed bg-white text-[#141416] hover:border-[#9c8052] hover:text-[#9c8052] text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-1.5"
              >
                <span>Dossier</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              {property.projectPhase === "ongoing" && (
                <button
                  onClick={onBook}
                  className="px-6 py-3.5 rounded border border-[rgba(20,20,22,0.18)] border-dashed bg-transparent text-[#141416] hover:border-[#141416] text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#9c8052]" />
                  <span>Book Viewing</span>
                </button>
              )}

              {property.brochureUrl && (
                <a
                  href={property.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#97968d] hover:text-[#9c8052] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Brochure PDF</span>
                </a>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Split-Screen Editorial Horizon Briefings (Pre-Launch & Future) ──
function HorizonBriefingChapter({
  statusFilter,
  onBookVisit,
  onReset,
}: {
  statusFilter: StatusFilter;
  onBookVisit: () => void;
  onReset: () => void;
}) {
  const isPreLaunch = statusFilter === "pre-launch";
  const isFuture = statusFilter === "future";

  const moodSrc = isPreLaunch
    ? "/assets/projects/aura/elevation-twilight.jpg"
    : "/assets/projects/eminence/elevation-front.jpg";

  return (
    <section className="py-24 md:py-36 bg-[#fffdf1] relative overflow-clip">
      <div className="max-w-[1720px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Muted Architectural Mood Study (6 Cols) */}
          <div className="lg:col-span-6 relative">
            <SlidingImage
              src={moodSrc}
              alt="Upcoming Onyx Coastal Horizons"
              direction="left"
              className="aspect-[16/10] rounded-2xl shadow-lg"
              imageClassName="grayscale-[22%] contrast-[0.95]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Editorial Narrative & Priority Desk CTA (6 Cols) */}
          <div className="lg:col-span-6 space-y-7">
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-[#9c8052]">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {isPreLaunch
                  ? "UPCOMING PRE-LAUNCH RELEASES"
                  : isFuture
                    ? "MASTER-PLAN HORIZON"
                    : "PORTFOLIO FILTER"}
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#141416] font-light leading-[1.03] tracking-tight">
              <MaskedWords
                segments={[
                  {
                    text: isPreLaunch
                      ? "Coastal Pre-Launch "
                      : isFuture
                        ? "Future Sanctuary "
                        : "Refined ",
                  },
                  {
                    text: isPreLaunch
                      ? "Briefings"
                      : isFuture
                        ? "Enclaves"
                        : "Selection",
                    className: "italic font-normal text-[#9c8052]",
                  },
                ]}
              />
            </h2>

            <p className="text-sm sm:text-base text-[#97968d] font-light leading-relaxed max-w-xl">
              {isPreLaunch
                ? "Upcoming coastal developments are currently in statutory sanctioning and architectural finalization. Request confidential priority briefings directly with Onyx Assets' partners prior to public release."
                : isFuture
                  ? "Long-horizon coastal estates across prime Udupi and Manipal belts are undergoing master-plan conceptualization. Join our off-market dossier list to stay informed as land parcels open."
                  : "No active estates match that exact typology and phase filter together."}
            </p>

            {/* Hairline Horizon Expectations */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 py-5 border-y border-black/10">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#97968d]">
                  Corridor
                </div>
                <div className="text-sm font-medium text-[#141416] mt-1">
                  Udupi & Manipal
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#97968d]">
                  Allocation Access
                </div>
                <div className="text-sm font-medium text-[#9c8052] mt-1">
                  Priority Desk Only
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#97968d]">
                  Tariff Guidance
                </div>
                <div className="text-sm font-medium text-[#141416] mt-1">
                  Released Upon Launch
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {isPreLaunch || isFuture ? (
                <Link
                  href="/consultation"
                  className="group px-8 py-4 rounded bg-[#141416] text-white text-xs font-mono uppercase tracking-widest hover:bg-[#9c8052] transition-colors shadow-lg inline-flex items-center gap-2"
                >
                  <span>Register Priority Interest</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ) : (
                <button
                  onClick={onBookVisit}
                  className="px-8 py-4 rounded bg-[#141416] text-white text-xs font-mono uppercase tracking-widest hover:bg-[#9c8052] transition-colors"
                >
                  Schedule Advisory
                </button>
              )}

              <button
                onClick={onReset}
                className="px-6 py-4 rounded border border-[rgba(20,20,22,0.18)] border-dashed text-[#141416] hover:border-[#141416] text-xs font-mono uppercase tracking-widest transition-colors"
              >
                Explore All 16 Estates
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
