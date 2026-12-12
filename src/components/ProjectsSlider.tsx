"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { ALL_PORTFOLIO, GALLERY_PHOTOS, Property } from "@/data/properties";
import { SocialCards, CardItem } from "@/components/ui/card-fan-carousel";
import { MaskedWords } from "@/components/ui/motion-primitives";
import { ConcreteTexture } from "@/components/ui/ConcreteTexture";

interface ProjectsSliderProps {
  onSelectProperty: (property: Property) => void;
  onOpenBookVisit?: () => void;
}

export function ProjectsSlider({ onSelectProperty }: ProjectsSliderProps) {
  const allProperties = useMemo(() => ALL_PORTFOLIO, []);

  const cards: CardItem[] = useMemo(
    () =>
      allProperties.map((prop) => ({
        imgUrl: prop.image,
        alt: prop.name,
        linkUrl: `/estates/${prop.id}`,
        title: prop.name,
        subtitle: `${prop.location.split(",")[0]} • ${prop.status}`,
      })),
    [allProperties]
  );

  const handleCardClick = (_: CardItem, index: number) => {
    const target = allProperties[index];
    if (target) {
      onSelectProperty(target);
    }
  };

  return (
    <section
      id="completed"
      className="py-24 md:py-32 bg-[#dcd9c8] border-t border-dashed border-black/12 relative overflow-clip"
    >
      {/* Warm stone concrete grain — greige variant */}
      <ConcreteTexture variant="greige" />

      {/* Low-opacity architectural collage of all Onyx properties */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none select-none overflow-hidden"
      >
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-3.5 -rotate-3 scale-110 opacity-[0.22] grayscale-[20%] contrast-[1.06] w-full h-full items-center">
          {GALLERY_PHOTOS.slice(0, 10).map((photo, idx) => (
            <div
              key={photo.id}
              className={`relative aspect-[4/3] w-full rounded-xl overflow-hidden ${
                idx % 2 === 1 ? "translate-y-4" : "-translate-y-2"
              }`}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="22vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, transparent 45%, #dcd9c8 98%)",
          }}
        />
      </div>

      <div className="max-w-[1720px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        {/* Minimalist Heading — Onyx Landmarks */}
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-[#141416] font-light tracking-tight">
            <MaskedWords
              segments={[
                { text: "Onyx " },
                {
                  text: "Landmarks",
                  className: "italic font-normal text-[#9c8052]",
                },
              ]}
            />
          </h2>
        </div>

        {/* Fanned Arc Carousel with Elastic GSAP Physics for Delivered Masterpieces */}
        <SocialCards cards={cards} onCardClick={handleCardClick} />
      </div>
    </section>
  );
}
