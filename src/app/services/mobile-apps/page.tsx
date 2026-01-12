import React from "react";
import { HeroSection } from "./_components/hero-section";
import OverviewSection from "./_components/overview-section";
import ServiceSection from "./_components/service-section";
import IosSection from "./_components/ios-section";
import ContactSection from "../modern-data-engineering/_components/contact-section";

const MobileAppPage: React.FC = () => {
  return (
    <section className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroSection />
        <OverviewSection />
        <ServiceSection />
        <IosSection />
        <ContactSection />
      </main>
    </section>
  );
};

export default MobileAppPage;
