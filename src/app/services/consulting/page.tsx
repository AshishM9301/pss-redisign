import { HeroSection } from "@/app/services/consulting/_components/hero-section";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import React from "react";
import Tree from "./_components/images/tree";
import Graph2 from "./_components/images/graph-2";
import Box from "./_components/images/box";
import Graph1 from "./_components/images/graph-1";

const ConsultingPage = () => {
  return (
    <div className="container mx-auto px-4 py-10">
      <HeroSection />

      <div className="mt-6 flex flex-col gap-4 px-4 py-3">
        <ConsultingCard
          image={
            <div className="rounded-2xl border-2 border-stone-100">
              <Graph1 />
            </div>
          }
          leftSide
          title="Strategic Assessment & Roadmap Development"
          description="Conduct in-depth assessments of current data capabilities, infrastructure 
maturity, and organizational readiness. We develop prioritized, phased 
roadmaps that translate business vision into actionable data initiatives."
        />
        <ConsultingCard
          iconBorder
          image={<Graph2 />}
          leftSide
          title="Data Monetization & Value Creation"
          description="Identify untapped opportunities to derive competitive advantage, create new 
revenue streams, and optimize operational efficiency through strategic data 
utilization."
        />
        <ConsultingCard
          iconBorder
          image={<Box />}
          title="Technology Stack Evaluation & Selection"
          description="Provide objective, evidence-based recommendations on platform, tools, and 
architectural patterns aligned with your data strategy and investment 
constraints."
        />
        <ConsultingCard
          image={<Tree />}
          leftSide
          title="Organizational Design & Capability Building"
          description="Define data team structures, competency models, and operating frameworks 
that embed a data-driven culture across the enterprise."
        />
      </div>
    </div>
  );
};

function ConsultingCard({
  title,
  description,
  iconBorder = false,
  image,
  leftSide = false,
}: {
  title: string;
  description: string;
  iconBorder?: boolean;
  image?: React.ReactNode;
  leftSide?: boolean;
}) {
  return (
    <Card
      className={cn(
        "mx-auto w-full max-w-5xl bg-transparent py-0 transition-all hover:shadow-lg",
        iconBorder ? "border-none" : "border-stone-600",
      )}
    >
      <div
        className={cn("flex gap-5", leftSide ? "flex-row-reverse" : "flex-row")}
      >
        <Card
          className={cn(
            "h-full w-full flex-1 items-center justify-center bg-transparent",
            iconBorder ? "border-stone-600" : "border-none",
          )}
        >
          <div className="flex flex-1 items-center justify-center rounded-lg text-stone-50">
            {image}
          </div>
        </Card>
        <Card
          className={cn(
            "flex w-full flex-1 flex-col items-center justify-center bg-transparent px-10 py-17",
            iconBorder ? "border-stone-600" : "border-none",
          )}
        >
          <CardTitle className="text-3xl font-bold text-white">
            {title}
          </CardTitle>
          <CardDescription className="mt-6 text-lg text-stone-50/90">
            {description}
          </CardDescription>
        </Card>
      </div>
    </Card>
  );
}

export default ConsultingPage;
