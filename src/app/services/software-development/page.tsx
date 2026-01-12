import SectionHeader from "@/app/_components/section-header";
import React from "react";
import { HeroSection } from "./_components/hero-section";
import DetailsSection from "./_components/detail-section";
import ApplicationModernizationSection from "./_components/application-modernization-section";

type Props = {};

const SoftwareDevelopmentPage = (props: Props) => {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a]">
      <main className="flex-1">
        <HeroSection />
        <DetailsSection />
        <ApplicationModernizationSection />
      </main>
    </div>
  );
};

export default SoftwareDevelopmentPage;
