"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  MaskedWords,
  ScrubbedText,
  SlidingImage,
  AnimatedCounter,
} from "@/components/ui/motion-primitives";
import { ConcreteTexture } from "@/components/ui/ConcreteTexture";
import type { CompanyStatItem } from "@/lib/cms-defaults";

function parseStatValue(raw: string): { value: number; unit: string } {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { value: 0, unit: raw };
  return { value: Number(match[1]), unit: match[2] || "" };
}

interface AboutSectionProps {
  stats?: CompanyStatItem[];
  propertyCount?: number;
}

export function AboutSection({ stats: cmsStats, propertyCount }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const defaultStats = [
    {
      value: 50,
      unit: "+",
      label: "Completed independent villas delivered across Udupi & coastal Karnataka.",
    },
    {
      value: 30,
      unit: "+",
      label: "Years of combined engineering and architectural mastery.",
    },
    {
      value: 5,
      unit: "",
      label: "Signature apartment developments across Udupi — completed, ongoing & pre-launch.",
    },
    {
      value: 100,
      unit: "%",
      label: "Structural trust and certified RERA compliance on every development.",
    },
  ];

  const stats =
    cmsStats && cmsStats.length > 0
      ? cmsStats.map((s) => {
          const isProjectCountStat = /signature apartment|apartment project|apartment development/i.test(
            `${s.label} ${s.sub}`
          );
          if (isProjectCountStat && typeof propertyCount === "number" && propertyCount > 0) {
            return {
              value: propertyCount,
              unit: "",
              label: s.sub || s.label,
            };
          }
          const parsed = parseStatValue(s.value);
          return {
            value: parsed.value,
            unit: parsed.unit,
            label: s.sub || s.label,
          };
        })
      : defaultStats.map((s, idx) =>
          idx === 2 && typeof propertyCount === "number" && propertyCount > 0
            ? { ...s, value: propertyCount }
            : s
        );

  return (
    <section
      id="about"
      className="py-28 md:py-40 bg-[#fffdf1] border-t border-dashed border-black/12 relative overflow-clip"
    >
      {/* Poured concrete grain — light variant, barely-there 3% opacity */}
      <ConcreteTexture variant="light" />

      <div className="max-w-[1720px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-mono tracking-[0.25em] text-[#9c8052] uppercase mb-12"
        >
          ABOUT
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          <div className="lg:col-span-7">
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-[#141416] font-light leading-[0.98] tracking-tight">
              <MaskedWords
                segments={[
                  { text: "Timeless " },
                  { text: "Design,", className: "italic font-normal text-[#9c8052]" },
                ]}
              />
              <br />
              <MaskedWords
                segments={[{ text: "Wellness-Focused Living." }]}
                delay={0.14}
              />
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-6 lg:pt-4">
            <ScrubbedText
              segments={[
                {
                  text: "Every element of Onyx Assets reflects an uncompromising commitment to excellence. From the structural durability of our foundations to our thoughtfully oriented floor plans, each property embodies a holistic approach to luxury living.",
                },
              ]}
              className="text-base sm:text-lg text-[#2c2b2f] font-light leading-relaxed"
            />
            <ScrubbedText
              segments={[
                {
                  text: "Whether you are seeking a landmark 3 or 4 BHK luxury apartment in Kunjibettu, a serene riverfront flat at Mission Compound, or a bespoke coastal residence, Onyx Assets crafts homes built to last for generations.",
                },
              ]}
              className="text-sm sm:text-base text-[#97968d] font-light leading-relaxed"
              baseOpacity={0.3}
            />
          </div>
        </div>

        {/* Stats + Frameless Pan-In Parallax Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-10 border-t border-dashed border-black/15">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.85,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="space-y-3"
              >
                <div className="text-6xl sm:text-7xl font-serif text-[#141416] font-light">
                  <AnimatedCounter
                    to={s.value}
                    suffix={s.unit}
                    suffixClassName="text-3xl sm:text-4xl text-[#9c8052]"
                  />
                </div>
                <p className="text-xs sm:text-sm font-mono tracking-wider uppercase text-[#97968d] leading-relaxed">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-6">
            <SlidingImage
              src="/assets/projects/opulence/elevation-day.jpg"
              alt="Opulence by Onyx Architectural Elevation"
              direction="left"
              className="aspect-[16/11] w-full bg-black/5"
              sizes="(max-width: 1024px) 100vw, 50vw"
              parallaxPercent={8}
              overlayGradient="bg-gradient-to-br from-[#9c8052]/10 via-transparent to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
