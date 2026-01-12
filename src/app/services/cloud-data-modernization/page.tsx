import React from "react";
import { HeroSection } from "../modern-data-engineering/_components/hero-section";
import LegacySection from "./_components/legacy-section";
import Image from "next/image";
import BannerSection from "./_components/banner-section";
import ServicesSection from "./_components/service-section";
import ContactSection from "../modern-data-engineering/_components/contact-section";

type Props = {};

const CloudDataModernizationPage = (props: Props) => {
  return (
    <section className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroSection />
        <LegacySection />
        <BannerSection />
        <ServicesSection />
      </main>
    </section>
  );
};

export default CloudDataModernizationPage;
