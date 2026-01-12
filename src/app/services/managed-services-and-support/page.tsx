import React from "react";
import { HeroSection } from "./_components/hero-section";
import ExcellenceSection from "./_components/excellence-section";
import ContactSection from "../modern-data-engineering/_components/contact-section";

type Props = {};

const ManagedServicesAndSupportPage: React.FC<Props> = () => {
  return (
    <section className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroSection />
        <ExcellenceSection />

        <ContactSection className="mx-auto mb-16 max-w-3xl rounded-md border border-white/10 pb-8" />
      </main>
    </section>
  );
};

export default ManagedServicesAndSupportPage;
