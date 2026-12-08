"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  MaskedWords,
  ScrubbedText,
  SlidingImage,
} from "@/components/ui/motion-primitives";
import { ConcreteTexture } from "@/components/ui/ConcreteTexture";

const AMENITY_SETS = [
  {
    id: "wellness",
    number: "01",
    label: "Wellness",
    title: "Sanctuary of Health & Vitality",
    description:
      "Top-floor Sports Arenas, dedicated yoga and meditation halls, and modern fitness gyms engineered for mindful daily rejuvenation across generations.",
    bigImage: "/assets/projects/opulence/elevation-day.jpg",
    smallImage: "/assets/projects/opulence/elevation-twilight-front.jpg",
    highlights: [
      "Top-Floor Indoor Sports Arena",
      "Dedicated Yoga & Fitness Gym Hall",
      "Kids Soft Play & Recreation Zone",
    ],
  },
  {
    id: "art",
    number: "02",
    label: "Art Inspired Spaces",
    title: "Illuminated Facades & Expansive Balconies",
    description:
      "Teakwood entryways, UPVC French windows, architectural lighting accents, and multi-balcony layouts spanning 2, 3 & 4 BHK residences celebrate proportion and natural light.",
    bigImage: "/assets/projects/eminence/elevation-sunset-corner.jpg",
    smallImage: "/assets/projects/eminence/elevation-front.jpg",
    highlights: [
      "Up to 4 Balconies per Residence",
      "Mini Party Hall & Social Lounge",
      "Architectural Exterior Lighting",
    ],
  },
  {
    id: "nature",
    number: "03",
    label: "Nature",
    title: "Cross-Ventilated Enclaves & Landscaped Paths",
    description:
      "Nestled in tranquil neighborhoods from Mission Compound to Kakkunje and Kunjibettu, Riviera, A.R. Sattva, and Aura weave landscaped walkways and natural ventilation shafts into everyday living.",
    bigImage: "/assets/projects/riviera/elevation-day.jpg",
    smallImage: "/assets/projects/sattva/elevation-1.jpg",
    highlights: [
      "Landscaped Walking Tracks & Citizen's Corner",
      "Badminton Court & Garden Enclaves",
      "Open-to-Sky Cross-Ventilation Courtyards",
    ],
  },
];

export function AmenitiesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="amenities"
      className="py-28 md:py-40 bg-[#dcd9c8] border-t border-dashed border-black/12 relative overflow-clip"
    >
      {/* Warm stone concrete grain — greige variant */}
      <ConcreteTexture variant="greige" />

      <div className="max-w-[1720px] mx-auto px-6 md:px-12 relative z-10">
        {/* Top Editorial Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-mono tracking-[0.25em] text-[#9c8052] uppercase block mb-3"
          >
            (CURATED AMENITIES)
          </motion.span>
          <h2 className="text-4xl sm:text-6xl font-serif text-[#141416] font-light tracking-tight">
            <MaskedWords segments={[{ text: "Spaces Designed for" }]} />
            <br />
            <MaskedWords
              segments={[
                {
                  text: "Elevated Living",
                  className: "italic font-normal text-[#9c8052]",
                },
              ]}
              delay={0.12}
            />
          </h2>
        </div>

        {/* Asymmetric Dual-Image Scrollytelling Spreads (Zero Tabs / Zero Box Frames) */}
        <div className="divide-y divide-black/10 border-t border-dashed border-black/15">
          {AMENITY_SETS.map((item, idx) => {
            const reverseColumns = idx % 2 === 1;
            const bigSlideDir = reverseColumns ? "right" : "left";
            const smallSlideDir = reverseColumns ? "left" : "right";

            return (
              <article
                key={item.id}
                className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
              >
                {/* Narrative + Asymmetric Secondary Pan-In Image */}
                <div
                  className={`lg:col-span-5 space-y-8 ${
                    reverseColumns ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-[#9c8052]">
                      <span>({item.number})</span>
                      <span className="text-black/25">/</span>
                      <span className="text-[#97968d]">{item.label}</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-serif text-[#141416] font-light leading-tight">
                      <MaskedWords segments={[{ text: item.title }]} />
                    </h3>

                    <ScrubbedText
                      segments={[{ text: item.description }]}
                      className="text-sm sm:text-base text-[#2c2b2f] font-light leading-relaxed"
                    />
                  </div>

                  {/* Minimalist Hairline Highlights */}
                  <ul className="divide-y divide-black/10 border-y border-black/10 text-xs sm:text-sm font-mono text-[#141416]">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="py-3 flex items-center justify-between"
                      >
                        <span>{highlight}</span>
                        <span className="w-1.5 h-1.5 rounded bg-[#9c8052]" />
                      </li>
                    ))}
                  </ul>

                  {/* Asymmetric Detail Image with Opposite Pan-In */}
                  <div className="w-3/4 sm:w-2/3 pt-2">
                    <SlidingImage
                      src={item.smallImage}
                      alt={`${item.label} Architectural Detail`}
                      direction={smallSlideDir}
                      className="aspect-[4/3] w-full bg-black/5"
                      sizes="(max-width: 1024px) 75vw, 25vw"
                      parallaxPercent={5}
                    />
                  </div>
                </div>

                {/* Primary Architectural Photograph */}
                <div
                  className={`lg:col-span-7 ${
                    reverseColumns ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <SlidingImage
                    src={item.bigImage}
                    alt={item.title}
                    direction={bigSlideDir}
                    className="aspect-[16/10] w-full bg-black/5"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    parallaxPercent={8}
                    overlayGradient="bg-gradient-to-t from-black/20 via-transparent to-transparent"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
