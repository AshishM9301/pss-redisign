import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import React from "react";
import SectionHeader from "../../_components/section-header";

const problems = [
  {
    icon: "/images/head.svg",
    title: "Talent is Scarce",
    description:
      "Critical roles sit empty for months. You’re burning cash on recruiters while your competitors launch features. Slow hiring is killing your time-to-market.",
  },
  {
    icon: "/images/electric.svg",
    title: "Risk is High",
    description:
      '"Cheap" offshore vendors expose you to IP theft and HIPAA fines. If they mess up, you can’t sue a ghost in a foreign jurisdiction. You are flying blind.',
  },
  {
    icon: "/images/arrow-up.svg",
    title: "Overhead is Toxic",
    description:
      "Domestic salaries are skyrocketing. You need to scale, but your P&L can’t handle the headcount. You are squeezed between growth and bankruptcy.",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="pb-20 md:pb-32">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Your Margins Are Bleeding Out."
          description="Every day you wait for 'perfect' local talent or rely on budget offshore vendors, you are losing market share."
        />

        <div className="grid grid-cols-1 md:grid-cols-3">
          {problems.map((problem) => (
            <Card
              key={problem.title}
              className="rounded-none border-stone-600 bg-transparent px-7 py-9 transition-all hover:shadow-lg"
            >
              <CardHeader className="gap-5">
                <Image
                  src={problem.icon}
                  alt={problem.title}
                  width={42}
                  height={42}
                />
                <div className="flex max-w-2xs flex-col gap-1">
                  <CardTitle className="text-2xl leading-8 font-medium text-stone-50">
                    {problem.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-6 font-medium text-stone-50">
                    {problem.description}
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
