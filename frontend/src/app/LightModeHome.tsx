"use client";

import { useEffect } from "react";
import HeroSection from "./home/components/HeroSection";
import ScrollStatementSection from "./home/components/ScrollStatementSection";
import DarkSplitSection from "./home/components/DarkSplitSection";
import WorkflowSection from "./home/components/WorkflowSection";
import SaasBusinessModelSection from "./home/components/SaasBusinessModelSection";
import TheOpportunitySection from "./home/components/TheOpportunitySection";
import DnaVerticalsShowcaseSection from "@/components/dna/DnaVerticalsShowcaseSection";
import { InsurerPortfolioSection } from "@/components/dna/InsurerPortfolioSection";
import HomeFaqSection from "./home/components/HomeFaqSection";
import CityLandscapeSection from "@/components/CityLandscapeSection";

export default function LightModeHome() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const hasHash = Boolean(window.location.hash);
      const navEntry = window.performance?.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      const isBackForward = navEntry?.type === "back_forward";

      if (!hasHash && !isBackForward) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }
  }, []);

  return (
    <main className="min-h-screen relative flex flex-col font-sans selection:bg-[#2FE0D0]/25 selection:text-[#0B1D3A] overflow-x-hidden transition-opacity duration-300 bg-white">
      <div className="flex-grow">
        <HeroSection />
        <ScrollStatementSection />
        <DarkSplitSection />
        <WorkflowSection />
        <SaasBusinessModelSection />
        <DnaVerticalsShowcaseSection />
        <TheOpportunitySection />
        <InsurerPortfolioSection variant="dark" showIndustriesLink />
        <HomeFaqSection />
        <CityLandscapeSection />
      </div>
    </main>
  );
}
