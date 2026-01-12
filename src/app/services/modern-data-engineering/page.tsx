import React from "react";
import { HeroSection } from "./_components/hero-section";
import DetailsSection from "./_components/detail-section";
import ReatTimeIntelligenceSection from "./_components/reat-time-intelligence-section";
import ContactSection from "./_components/contact-section";
type Props = {};

const ModernDataEngineeringPage = (props: Props) => {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a]">
      <main className="flex-1">
        <HeroSection />
        <DetailsSection />
        <ReatTimeIntelligenceSection />
        <ContactSection />
      </main>
    </div>
  );
};

export default ModernDataEngineeringPage;
