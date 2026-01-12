import SectionHeader from "@/app/_components/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";
import { BsDatabaseFillGear, BsGraphUp } from "react-icons/bs";
import { IoInfiniteOutline, IoShieldCheckmarkSharp } from "react-icons/io5";
type Props = {};

const ExcellenceSection = (props: Props) => {
  const excellence = [
    {
      id: 1,
      icon: <BsDatabaseFillGear className="size-20" />,
      title: "End-to-end data platform support and monitoring",
      description: "24/7 monitoring and proactive support.",
    },
    {
      id: 2,
      icon: <IoInfiniteOutline className="size-20" />,
      title: "DataOps, DevOps, and CI/CD enablement for data pipelines",
      description: "Automated data deployment and delivery.",
    },
    {
      id: 3,
      icon: <IoShieldCheckmarkSharp className="size-20" />,
      title: "Proactive governance and incident management",
      description: "Ensure data integrity and rapid resolution.",
    },
    {
      id: 4,
      icon: <BsGraphUp className="size-20" />,
      title: "Continuous optimization and SLA-driven operations",
      description: "Drive continuous SLA optimization.",
    },
  ];
  return (
    <section className="container mx-auto px-6 py-20">
      <SectionHeader
        className="max-w-3xl"
        title="Operational Excellence"
        description="Advanced data operations deliver reliable, cost-efficient, and compliant cloud data management through continuous monitoring, automation, governance, and optimization."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {excellence.map((item, index) => (
          <Card
            key={index}
            className="rounded-sm border border-white/10 bg-transparent"
          >
            <div className="px-6 text-orange-500">{item.icon}</div>
            <CardHeader className="flex items-center gap-2 text-white">
              <CardTitle className="px-4 text-2xl font-medium">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-8 text-stone-50">
              <p>{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ExcellenceSection;
