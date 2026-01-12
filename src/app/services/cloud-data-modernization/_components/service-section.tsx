import SectionHeader from "@/app/_components/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Image from "next/image";
import React from "react";

type Props = {};

const ServicesSection = (props: Props) => {
  const services = [
    {
      id: 1,
      image: "/images/cloud.svg",
      title: "Multi-Cloud Mastery",
      subtitle: "Architecture & Platforms",
      points: [
        "Design resilient architectures across Azure Synapse, AWS Redshift/S3, and GCP BigQuery",
        "Incorporate data lakes, warehouses, and serverless compute",
        "Enable hybrid/multi-cloud interoperability",
      ],
    },
    {
      id: 2,
      image: "/images/clock.svg",
      title: "Efficiency Engine",
      subtitle: "Optimization & Scale",
      points: [
        "Implement FinOps practices, auto-scaling policies, and reserved instances",
        "Query optimization to reduce cloud spend by up to 40%",
        "Ensure high availability and elastic scaling",
      ],
    },
    {
      id: 3,
      image: "/images/shield.svg",
      title: "Fortress Controls",
      subtitle: "Security & Compliance",
      points: [
        "Deploy end-to-end encryption (at-rest/transit)",
        "Fine-grained IAM roles and zero-trust access",
        "Continuous compliance monitoring aligned with SOC2, ISO 27001, and regional data sovereignty",
      ],
    },
  ];

  return (
    <section id="services" className="container mx-auto px-6 py-20">
      <SectionHeader title="Cloud Foundations" description="" />
      <div className="grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.id} className="rounded-none bg-transparent">
            <div className="flex items-center gap-2 p-6">
              <Image
                src={service.image}
                alt={service.title}
                width={200}
                height={200}
                className="size-24"
              />
            </div>
            <CardHeader className="text-white">
              <CardTitle className="text-2xl font-bold">
                {service.title}
              </CardTitle>
              <h3>{service.subtitle}</h3>
            </CardHeader>
            <CardContent className="text-white">
              <ul className="flex flex-col gap-3">
                {service.points.map((point, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm">
                    <Check className="h-5 w-5 shrink-0 text-orange-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
