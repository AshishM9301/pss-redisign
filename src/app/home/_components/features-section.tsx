import SectionHeader from "../../_components/section-header";
import { ServicesBentoGrid } from "@/app/home/_components/services-bento-grid";

export function FeaturesSection() {
  return (
    <section id="problem" className="pb-20 md:pb-32">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Enterprise-Grade Capabilities."
          description="From reviving stalled cloud migrations to deploying ML Ops—we manage the full data lifecycle."
        />

        <ServicesBentoGrid />
      </div>
    </section>
  );
}
