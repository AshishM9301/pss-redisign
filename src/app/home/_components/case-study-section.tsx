import { Command } from "@/components/ui/command";
import React from "react";

type Props = {};

export default function CaseStudySection(props: Props) {
  return (
    <section id="case-study" className="pb-20 md:pb-32">
      <div className="mx-auto flex max-w-4xl flex-row border border-stone-600 text-stone-50">
        <div className="mt-[15px] flex flex-1 flex-col gap-4 px-9 py-6">
          <h4 className="text-sm font-medium text-stone-50">
            Case Study: Tier-1 Healthcare Provider
          </h4>
          <h2 className="max-w-52 text-2xl font-semibold">
            We Slashed Wait Times by 40%.
          </h2>
          <p className="text-base font-medium text-stone-50">
            The Pain: Drowning in patient billing tickets. The Fix: Deployed 50
            HIPAA-trained "Hybrid-Shore" agents in 14 days.
          </p>
          <p className="rounded-md border border-orange-400 bg-[#441306]/20 p-3 text-base font-medium text-stone-50">
            "PSS isn't a vendor. They are the reason we hit our Q4 targets."
            <br />— CIO, Fortune 1000 Firm
          </p>
        </div>
        <div
          style={{
            backgroundImage:
              " linear-gradient(to right, rgba(0, 0, 0, 0.6), rgba(0, 0, 0,0.8)),url('https://images.unsplash.com/photo-1435575653489-b0873ec954e2')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          className="flex-1"
        >
          <div className="flex flex-col gap-4 px-9 py-6 font-medium text-stone-50">
            <div className="flex flex-col gap-2 font-medium text-stone-50">
              <h2 className="text-5xl">40%</h2>
              <h4 className="text-2xl">Faster Response</h4>
            </div>
            <div className="flex flex-col gap-2 font-medium text-stone-50">
              <h2 className="text-5xl">30%</h2>
              <h4 className="text-2xl">Lower Operation Spend</h4>
            </div>
            <div className="flex flex-col gap-2 font-medium text-stone-50">
              <h2 className="text-5xl">99.9%</h2>
              <h4 className="text-2xl">Data Accuracy</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
