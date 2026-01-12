import React from "react";
import { HeroSection } from "./_components/hero-section";
import FeatureSection from "./_components/feature-section";
import ContactSection from "../modern-data-engineering/_components/contact-section";

type Props = {};

const DataGovernanceAndQualityPage = (props: Props) => {
  return (
    <section className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroSection />
        <FeatureSection />
        <ContactSection />
      </main>
    </section>
  );
};

export default DataGovernanceAndQualityPage;
