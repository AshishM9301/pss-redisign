import React from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: React.ReactNode;
  description: string;
  className?: string;
};

const SectionHeader = (props: Props) => {
  return (
    <div className={cn("mx-auto mb-16 max-w-md", props.className)}>
      <h2 className="mb-4 text-center text-3xl leading-none font-medium text-white sm:text-4xl md:text-5xl">
        {props.title}
      </h2>
      <p className="text-center text-sm leading-6 font-medium text-stone-50 sm:text-sm md:text-base">
        <span className="">{props.description}</span>
      </p>
    </div>
  );
};

export default SectionHeader;
