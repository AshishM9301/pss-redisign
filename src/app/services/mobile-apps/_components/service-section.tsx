import SectionHeader from "@/app/_components/section-header";
import React from "react";
import { GoDotFill } from "react-icons/go";
type Props = {};

const ServiceSection = (props: Props) => {
  const services = [
    "Promotion Channel",
    "Audience Reach",
    "Customer Insights Platform",
    "Client Management Excellence",
    "Enhanced Branding Power",
    "Seamless B2B/B2C",
    "Sales & Visibility Surge",
    "App Store Dominance",
    "Loyalty Driver",
  ];
  return (
    <section className="container mx-auto px-6 pb-20">
      <SectionHeader
        title="Your business needs our fabulous services because :"
        description=""
        className="mx-0 flex max-w-7xl"
        titleClassName="text-left"
      />
      <div>
        <ul className="grid grid-cols-3 gap-10">
          {services.map((service, index) => (
            <li
              key={index}
              className="flex items-center gap-2 text-2xl font-medium text-stone-50"
            >
              <div className="flex items-center justify-center rounded-full bg-orange-500/10 p-1">
                {" "}
                <GoDotFill className="size-5 text-orange-500" />
              </div>
              {service}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServiceSection;
