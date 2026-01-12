import SectionHeader from "@/app/_components/section-header";
import Image from "next/image";
import React from "react";
import { VscAzure } from "react-icons/vsc";
import { FaAws, FaDigitalOcean, FaGoogle } from "react-icons/fa6";
import { DiGoogleCloudPlatform } from "react-icons/di";

type Props = {};

const LegacySection = (props: Props) => {
  const legacySystems = [
    {
      id: 1,
      image: <VscAzure className="size-32 text-blue-500" />,
      title: "Azure",
      description:
        "Azure is a cloud platform that provides a range of services for data management and analytics.",
    },
    {
      id: 2,
      image: <FaAws className="size-32 text-orange-500" />,
      title: "AWS",
      description:
        "AWS is a cloud platform that provides a range of services for data management and analytics.",
    },
    {
      id: 3,
      image: <DiGoogleCloudPlatform className="size-32 text-blue-500" />,
      title: "Google Cloud",
      description:
        "Google Cloud is a cloud platform that provides a range of services for data management and analytics.",
    },
    {
      id: 4,
      image: <FaDigitalOcean className="size-32 text-blue-500" />,
      title: "Digital Ocean",
      description:
        "Digital Ocean is a cloud platform that provides a range of services for data management and analytics.",
    },
  ];

  return (
    <section id="legacy" className="container mx-auto px-6 py-20">
      <SectionHeader
        className="mb-10 max-w-2xl"
        title="Migration of Legacy Systems"
        description="Strategies for seamless transition from on-premises databases and ETL pipelines to cloud-native data platforms like Snowflake, Databricks, and BigQuery."
      />
      <div className="flex justify-center gap-10">
        {legacySystems.map((system) => (
          <div key={system.id}>{system.image}</div>
        ))}
      </div>
    </section>
  );
};

export default LegacySection;
