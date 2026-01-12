import React from "react";
import { HeroSection } from "./_components/hero-section";
import OverviewSection from "./_components/overview-section";
import ServiceSection from "./_components/service-section";
import IosSection from "./_components/ios-section";
import { CTASection } from "@/app/home/_components/cta-section";
import ContactSection from "../modern-data-engineering/_components/contact-section";

type Props = {};

const MobileAppPage: React.FC<Props> = () => {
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
