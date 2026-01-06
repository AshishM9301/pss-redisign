"use client";

import React, { useState } from "react";
import SectionHeader from "../../_components/section-header";
import { Button } from "@/components/ui/button";
import OperationCarousel from "./operation-carousel";
import { cn } from "@/lib/utils";

const OperationSection = () => {
  const [activeOperation, setActiveOperation] = useState<string>("operation-1");
  return (
    <section id="operation" className="py-20 md:py-32">
      <div className="container mx-auto rounded-lg px-4 pb-6">
        <SectionHeader
          className="max-w-xl pt-10 md:pt-16"
          title="Precision Operations for Regulated Industries"
          description=""
        />

        <div className="flex justify-center gap-2 px-4 md:gap-4 md:px-0">
          {operations.map((operation) => (
            <OperationButton
              key={operation.id}
              id={operation.id}
              title={operation.buttonTitle}
              active={activeOperation === operation.id}
              onClick={() => setActiveOperation(operation.id)}
            />
          ))}
        </div>

        <div className="mt-10">
          <OperationCarousel
            activeOperation={activeOperation}
            setCurrentActive={setActiveOperation}
            operations={operations}
          />
        </div>
      </div>
    </section>
  );
};

const operations = [
  {
    id: "operation-1",
    buttonTitle: "Healthcare",
    title: `Stop  Denials. <br/> Accelerate <br/> Cash.`,
    description:
      "HIPAA-compliant Revenue Cycle Management. Our coders (ICD-10) and billing specialists slash denial rates and ensure audit readiness. We sign the BAA, so you stay safe.",
    image: "https://images.unsplash.com/photo-1584827386894-fc939dad6078",
    benefits: ["Medical Coding & Billing", "24/7 Patient Support"],
    actionButtonText: "See Health Care Study",
    actionButtonHref: "/health-care-study",
  },
  {
    id: "operation-2",
    buttonTitle: "Technology",
    title: "Scale Your Squad in 72 Hours.",
    description:
      "Need Python, React, or SAP experts? Don't wait 6 months. Access top 1% talent immediately. We integrate directly into your Jira/Agile workflow.",
    image: "https://images.unsplash.com/photo-1584827386894-fc939dad6078",
    benefits: ["Legacy Modernization", "Cloud-Native Development"],
    actionButtonText: "View Tech Stack",
    actionButtonHref: "/tech-stack",
  },
  {
    id: "operation-3",
    buttonTitle: "Finance",
    title: "Audit-Ready Financial Ops.",
    description:
      "From QuickBooks hosting to complex data entry. We optimize your data supply chain with 99.9% accuracy and full SOX compliance readiness.",
    image: "https://images.unsplash.com/photo-1584827386894-fc939dad6078",
    benefits: ["Accounts Payable/Receivable", "Data Reconciliation"],
    actionButtonText: "See Finance Results",
    actionButtonHref: "/finance-results",
  },
];

const OperationButton = ({
  id,
  title,
  onClick,
  active,
}: {
  id: string;
  title: string;
  onClick: () => void;
  active: boolean;
}) => {
  return (
    <Button
      variant="outline"
      className={cn(
        "rounded-full border-stone-500 bg-transparent px-[14px] py-2 text-stone-50",
        active && "bg-[#F63A22] text-stone-50",
      )}
      id={id}
      onClick={onClick}
    >
      <span>{title}</span>
    </Button>
  );
};

export default OperationSection;
