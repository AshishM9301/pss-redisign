import { HeroSection } from "./_components/hero-section";
import { FeaturesSection } from "./_components/features-section";
import { AboutSection } from "./_components/about-section";
import { StatsSection } from "./_components/stats-section";
import { CTASection } from "./_components/cta-section";
import { Footer } from "./_components/footer";
import { Header } from "./_components/header";
import { TrustSection } from "./_components/trust-section";
import { ProblemSection } from "./_components/problem-section";
import FeaturesTwoSection from "./_components/features-two-section";
import OperationSection from "./_components/operation-section";
import CaseStudySection from "./_components/case-study-section";
import CalculatorSection from "./_components/calculator-section";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustSection />
        <ProblemSection />
        <FeaturesSection />
        <FeaturesTwoSection />
        <OperationSection />
        <CaseStudySection />
        <CalculatorSection />
        <AboutSection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
