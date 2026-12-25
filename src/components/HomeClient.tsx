"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSlider } from "@/components/ProjectsSlider";
import { OngoingSection } from "@/components/OngoingSection";
import { UpcomingSection } from "@/components/UpcomingSection";
import { WalkthroughReelsStrip } from "@/components/WalkthroughReelsStrip";
import { ReelLightboxModal } from "@/components/ReelLightboxModal";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { ProjectModal } from "@/components/ProjectModal";
import { ConversionDock } from "@/components/ConversionDock";
import type { CmsData } from "@/lib/cms";
import type { Property } from "@/data/properties";

export function HomeClient({ data }: { data: CmsData }) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const walkthroughReels = data.galleryPhotos.filter(
    (item) => item.mediaType === "video"
  );
  const router = useRouter();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenBookVisit = () => {
    router.push("/consultation");
  };

  const handleExploreResidences = () => {
    scrollToSection("completed");
  };

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-[#fffdf1] text-[#141416]">
        {/* Transparent Hero Navigation -> Off-White Glass on Main Page */}
        <Navbar onOpenBookVisit={handleOpenBookVisit} />

        {/* Hero — coastal morning -> ONYX architectural capture */}
        <Hero
          onExplore={handleExploreResidences}
          onBookVisit={handleOpenBookVisit}
        />

        {/* About — scrubbed narrative + animated stat counters + sliding parallax image */}
        <AboutSection
          stats={data.settings.stats}
          propertyCount={data.properties.length}
        />

        {/* 1. Onyx Landmarks — Animated Card Fan Slideshow (All Properties) */}
        <ProjectsSlider
          properties={data.properties}
          galleryPhotos={data.galleryPhotos}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
          onOpenBookVisit={handleOpenBookVisit}
        />

        {/* 2. Signature Residences — Full Portfolio Smooth Scroll Showcase */}
        <OngoingSection
          properties={data.properties}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
          onOpenBookVisit={handleOpenBookVisit}
        />

        {/* 2.5 Walkthrough Reels — 9:16 Interior Films with Ambient Sound */}
        {walkthroughReels.length > 0 && (
          <section className="py-20 md:py-28 bg-[#f4f1e6] border-t border-dashed border-black/12">
            <div className="max-w-[1720px] mx-auto px-6 md:px-12">
              <WalkthroughReelsStrip
                reels={walkthroughReels}
                onSelectReel={(idx) => setActiveReelIndex(idx)}
              />
            </div>
          </section>
        )}

        {/* 3. What Onyx Offers & Future Launches (Aura & Aurora) */}
        <UpcomingSection
          properties={data.properties}
          pillars={data.settings.pillars}
          upcomingConcepts={data.settings.upcomingConcepts}
          onSelectProperty={(prop) => setSelectedProperty(prop)}
          onOpenBookVisit={handleOpenBookVisit}
        />

        {/* Homeowner Voices & Advisory Testimonials */}
        <TestimonialsSection testimonials={data.testimonials} />

        {/* Frequently Asked Questions — Target for header FAQ link */}
        <FaqSection faqs={data.settings.faqs} />

        {/* Minimalist Editorial Footer */}
        <Footer
          onOpenBookVisit={handleOpenBookVisit}
          properties={data.properties}
          contact={data.settings.contact}
        />

        {/* Persistent Luxury Conversion Dock (WhatsApp + VIP Schedule Viewing) */}
        <ConversionDock
          watchHeroElement
          activePropertyName={selectedProperty?.name}
          properties={data.properties}
          contact={data.settings.contact}
        />

        {/* Property Detail Modal */}
        <ProjectModal
          property={selectedProperty}
          contact={data.settings.contact}
          onClose={() => setSelectedProperty(null)}
          onBookVisit={() => {
            setSelectedProperty(null);
            handleOpenBookVisit();
          }}
        />

        {/* Walkthrough Reel Lightbox with Ambient Soundscapes */}
        <ReelLightboxModal
          reels={walkthroughReels}
          activeIndex={activeReelIndex}
          onClose={() => setActiveReelIndex(null)}
          onChangeIndex={(idx) => setActiveReelIndex(idx)}
          onBookVisit={handleOpenBookVisit}
        />
      </main>
    </SmoothScroll>
  );
}
