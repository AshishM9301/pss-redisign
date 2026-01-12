import SectionHeader from "@/app/_components/section-header";
import { BookIcon, Brain, Globe, ServerIcon, ZapIcon } from "lucide-react";
import React from "react";

type Props = {};

const keyCompetencies = [
  "Integrated service offerings for end-to-end global applications lifecycle management",
  "Creative commercial models enabling business-aligned, outcome-based contracts",
  "Deep enterprise application integration capabilities and skills across key industry verticals",
  "Proven knowledge management consulting services for leading global companies",
  "Business application consulting powered by deep domain experience and technology expertise",
];

const keyPoints = [
  {
    id: "process-automation",
    icon: <ZapIcon className="size-6 text-orange-500" fill="currentColor" />,
    title: "Process Automation",
    description:
      "We eliminate manual processes through intelligent automation, boosting operational agility and effectiveness across industries.",
  },
  {
    id: "hybrid-delivery",
    icon: <Globe className="size-6 text-blue-500" />,
    title: "Hybrid Delivery",
    description:
      "We combine on-site consulting with near/offshore expertise, delivering optimal systems integration at competitive costs while leveraging centers of excellence to accelerate global deployments and minimize risks.",
  },
  {
    id: "industry-expertise",
    icon: <Brain className="size-6 text-purple-500" />,
    title: "Industry Expertise",
    description:
      "We leverage our expertise in various industries to deliver solutions that are not only technically sound but also aligned with the business goals of our clients.",
  },
];

const ApplicationModernizationSection = (props: Props) => {
  return (
    <section className="container mx-auto px-4 py-10">
      <SectionHeader
        className="container mx-0 mb-10 max-w-full text-left"
        titleClassName="text-left"
        textClassName="text-left"
        title="Application Modernization"
        description=""
      />

      <div className="mt-12 flex flex-col gap-4 text-base font-medium text-stone-50">
        <h2 className="mt-6 text-2xl font-bold text-white">Overview</h2>
        <p>
          PSS Technology's{" "}
          <span className="text-orange-500">workflow software</span> portfolio
          revolutionizes how enterprises handle information—capturing, storing,
          managing, sharing, finding, and delivering data with unmatched
          efficiency. We{" "}
          <span className="text-orange-500">eliminate manual processes</span>{" "}
          through intelligent automation, boosting operational agility and
          effectiveness across industries. Our{" "}
          <span className="text-blue-500">hybrid delivery model</span> combines
          on-site consulting with near/offshore expertise, delivering optimal
          systems integration at competitive costs while leveraging centers of
          excellence to accelerate global deployments and minimize risks.
        </p>

        {keyPoints.map((point) => (
          <div key={point.id} className="flex items-start gap-4">
            <div>{point.icon}</div>
            <h3 className="text-lg font-bold text-white">{point.title}</h3>
          </div>
        ))}

        <h2 className="mt-6 text-2xl font-bold text-white">Key Competencies</h2>
        <ul className="list-inside list-disc">
          {keyCompetencies.map((competency) => (
            <li key={competency} className="pl-4 text-stone-50">
              {competency}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ApplicationModernizationSection;
