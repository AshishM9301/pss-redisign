import SectionHeader from "@/app/_components/section-header";
import { Card } from "@/components/ui/card";
import { BookOpen, Gauge, Cloud, Tag, Link2, GitBranch } from "lucide-react";
import React from "react";

type Props = {};

const FeatureSection = (props: Props) => {
  const frameworks = [
    {
      id: 1,
      title: "DAMA-DMBOK Framework",
      description:
        "Comprehensive data management body of knowledge providing industry-standard principles, practices, and methodologies for effective data governance and quality management.",
      icon: <BookOpen className="size-12 text-orange-500" />,
    },
    {
      id: 2,
      title: "DCAM Assessment Model",
      description:
        "DCAM (Data Capability Assessment Model) evaluates organizational data management capabilities through 34 detailed metrics across seven core areas, offering maturity benchmarking tailored for regulated industries like finance, helping identify gaps and prioritize improvements.",
      icon: <Gauge className="size-12 text-orange-500" />,
    },
    {
      id: 3,
      title: "CDMC Cloud Framework",
      description:
        "CDMC (Cloud Data Management Certification) framework specifically addresses cloud-native data challenges, emphasizing multi-cloud data integrity, automated compliance controls, secure access management, and scalability to support hybrid environments effectively.",
      icon: <Cloud className="size-12 text-orange-500" />,
    },
    {
      id: 4,
      title: "Metadata Management Tools",
      description:
        "Enterprise platforms like Apache Atlas (open-source Hadoop integration), Alation (collaborative data search), and Collibra (policy-driven governance) centralize metadata cataloging, automate lineage tracking, facilitate self-service discovery, and integrate with BI tools for enhanced data usability.",
      icon: <Tag className="size-12 text-orange-500" />,
    },
    {
      id: 5,
      title: "MDM and RDM Practices",
      description:
        "Master Data Management (MDM) consolidates and synchronizes critical business entities like customers and products across systems; Reference Data Management (RDM) standardizes codes, hierarchies, and taxonomies to eliminate duplicates, reduce errors, and ensure consistent reporting enterprise-wide.",
      icon: <Link2 className="size-12 text-orange-500" />,
    },
    {
      id: 6,
      title: "Data Lineage Compliance",
      description:
        "Data lineage tools track end-to-end data flows, transformations, and dependencies for full observability; they enforce compliance with BCBS239 (risk data aggregation), GDPR (personal data privacy), and HIPAA (protected health information) through audit trails, impact analysis, and automated reporting.",
      icon: <GitBranch className="size-12 text-orange-500" />,
    },
  ];

  return (
    <section id="features" className="container mx-auto px-6 py-20">
      <SectionHeader
        title="Core Frameworks"
        description="Industry-leading frameworks and practices for comprehensive data governance and quality management."
      />
      <div className="mt-10 flex flex-wrap justify-center">
        {frameworks.map((framework) => (
          <Card
            key={framework.id}
            className="relative max-w-sm rounded-none border border-white/20 bg-transparent p-8 text-white"
          >
            <div className="flex flex-col gap-6 text-left">
              <div className="flex items-center justify-start">
                {framework.icon}
              </div>
              <h3 className="text-2xl font-bold">{framework.title}</h3>
              <p className="text-base leading-relaxed text-white/90">
                {framework.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
