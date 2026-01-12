import SectionHeader from "@/app/_components/section-header";
import React from "react";
import { HeroSection } from "./_components/hero-section";
import ContactSection from "../modern-data-engineering/_components/contact-section";
import ServicesSection from "./_components/services-section";

type Props = {};

const DigitalTransformationPage = (props: Props) => {
  return (
    <section className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <ContactSection />
      </main>
    </section>
  );
};

export default DigitalTransformationPage;
