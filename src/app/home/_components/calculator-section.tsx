"use client";
import * as React from "react";
import SectionHeader from "../../_components/section-header";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

export default function CalculatorSection() {
  const [value, setValue] = React.useState(4);

  return (
    <section id="calculator" className="container mx-auto px-3 pb-20 md:pb-32">
      <div className="flex flex-col gap-4 rounded-md bg-[#161616] p-4 md:p-9">
        <SectionHeader
          className="mb-10"
          title="See How Much You Are Overpaying"
          description="Adjust the slider to see annual savings vs. US hiring."
        />
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 rounded-md bg-[#0c0c0c] p-4 text-stone-50 md:p-9">
          <h4 className="text-center text-base font-medium">
            Number of Employees to Outsource :{" "}
            <span className="text-xl">{value}</span>
          </h4>

          <Slider
            defaultValue={[value]}
            max={100}
            step={1}
            onValueChange={(v: number[]) => {
              if (typeof v[0] === "number") setValue(Math.round(v[0]));
            }}
          />

          <h4 className="text-center text-base font-medium">
            Potential Annual Savings
          </h4>
          <h2 className="text-center text-5xl font-medium">$180,000</h2>
          <Button className="flex items-center justify-center self-center rounded-sm bg-[#F63A22] px-2.5 py-3 text-base text-white hover:bg-[#B91C1C]">
            Send Me My Savings Report
          </Button>
        </div>
        <p className="mt-5 text-center text-base font-medium text-stone-50">
          *Based on avg. US salary + overhead vs. PSS Hybrid rates.
        </p>
      </div>
    </section>
  );
}
