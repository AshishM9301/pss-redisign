import React from "react";
import SectionHeader from "../../_components/section-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const cqData = [
  {
    id: "1",
    question: "Is my IP actually safe ?",
    answer:
      "Yes. We are a US Corporation under US Law. Your IP stays in our secure, monitored VDI environments. It never touches a personal device.",
  },
  {
    id: "2",
    question: "Why not just hire a freelancer?",
    answer:
      "Freelancers disappear. We don't. We provide enterprise-grade recourse, management, and continuity. We are a partner, not a gig.",
  },
  {
    id: "3",
    question: "How fast can we start?",
    answer:
      'Fast. We have a "Bench Strength" of 150+ vetted experts. We typically deploy teams in 7 to 14 days.',
  },
];

export default function CqSection() {
  return (
    <section id="cq" className="container mx-auto pb-20 md:pb-32">
      <SectionHeader
        className="max-w-xl"
        title="Common Questions"
        description=""
      />
      <div className="text-stone-50">
        <Accordion
          type="single"
          className="mx-auto flex max-w-3xl flex-col gap-3 border-b border-stone-600"
          collapsible
          defaultValue={cqData[0]?.id ?? ""}
        >
          {cqData.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="border border-stone-600 px-7 py-5"
            >
              <AccordionTrigger className="text-2xl font-semibold hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base font-medium">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
