import SectionHeader from "@/app/_components/section-header";
import { Card } from "@/components/ui/card";
import { BubblesIcon, CloudUpload } from "lucide-react";
import React, { Children } from "react";
import { PiLightbulbFill } from "react-icons/pi";
type Props = {};

const details = [
  {
    title: "Design & Analytics",
    points: [
      "Design and implement data architectures",
      "Advanced analytics capabilities",
      "Transform raw data into actionable insights",
    ],
    icon: <CloudUpload className="size-20 text-orange-500" />,
  },
  {
    title: "Architecture & Modernization",
    points: [
      "Modernize legacy data systems",
      "Build scalable cloud-native architectures",
      "Apply industry best practices",
    ],
  },
  {
    title: "AI Maintenance & Orchestration Services",
    points: [
      "Orchestrate AI/ML workflows",
      "Monitor and optimize performance",
      "Ensure continuous improvement",
    ],
    icon: <PiLightbulbFill className="size-20 text-orange-500" />,
  },
];

const Icon = ({ children }: { children: React.ReactNode }) => {
  return <div className="flex items-center justify-center">{children}</div>;
};

const DetailsSection = (props: Props) => {
  return (
    <section
      id="details"
      className="relative z-[1000] -mt-20 bg-transparent pb-20"
    >
      <div className="container mx-auto px-10 lg:px-16">
        <div className="flex flex-col gap-2 lg:flex-row lg:gap-8">
          {details.map((detail) => (
            <Card
              key={detail.title}
              className="relative flex-1 rounded-none bg-transparent px-10 text-white"
            >
              <div className="absolute inset-0 z-[-1] w-full bg-[#161616] blur-xl" />
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-6">
                  <h3 className="text-center text-2xl font-bold">
                    {detail.title}
                  </h3>
                  <ul className="list-inside list-disc space-y-1 text-base text-stone-50">
                    {detail.points.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Icon>{detail.icon}</Icon>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DetailsSection;
