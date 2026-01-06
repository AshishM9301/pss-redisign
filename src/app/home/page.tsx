import { HeroSection } from "./_components/hero-section";
import { FeaturesSection } from "./_components/features-section";
import { CTASection } from "./_components/cta-section";
import { TrustSection } from "./_components/trust-section";
import { ProblemSection } from "./_components/problem-section";
import FeaturesTwoSection from "./_components/features-two-section";
import OperationSection from "./_components/operation-section";
import CaseStudySection from "./_components/case-study-section";
import CalculatorSection from "./_components/calculator-section";
import CqSection from "./_components/cq-section";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a]">
      <main className="flex-1">
        <HeroSection />
        <TrustSection />
        <ProblemSection />
        <FeaturesSection />
        <FeaturesTwoSection />
        <OperationSection />
        <CaseStudySection />
        <CalculatorSection />
        <CqSection />
        <CTASection />
      </main>
    </div>
  );
}
