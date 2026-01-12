import SectionHeader from "@/app/_components/section-header";
import React from "react";

const OverviewSection = () => {
  return (
    <section className="container mx-auto px-6 pt-20 pb-10">
      <SectionHeader
        title="Mobile Apps: Your Gateway to Business Success"
        description="Smartphones have evolved from basic communication devices into powerful productivity hubs, compelling businesses to prioritize mobile app development. Today, apps are indispensable companions, simplifying daily life and fueling the global smartphone boom.

If you've overlooked mobile apps' potential, now's the moment to act. Supercharge your business with our expert services—our skilled team delivers seamless, cutting-edge apps to elevate your brand effortlessly."
        className="flex max-w-5xl flex-col items-center justify-center gap-10"
        textClassName="font-light text-justify"
        titleClassName="max-w-3xl mt-12"
      />
    </section>
  );
};

export default OverviewSection;
