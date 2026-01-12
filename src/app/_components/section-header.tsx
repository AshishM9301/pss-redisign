import React from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: React.ReactNode;
  description: React.ReactNode;
  className?: string;
  titleClassName?: string;
  textClassName?: string;
};

const SectionHeader = (props: Props) => {
  const description = props.description;
  return (
    <div className={cn("mx-auto mb-16 max-w-md", props.className)}>
      <h2
        className={cn(
          "mb-4 text-center text-3xl leading-none font-medium text-white sm:text-4xl md:text-5xl",
          props.titleClassName,
        )}
      >
        {props.title}
      </h2>
      <p
        className={cn(
          "text-center text-sm leading-6 font-medium text-stone-50 sm:text-sm md:text-base",
          props.textClassName,
        )}
      >
        {description}
      </p>
    </div>
  );
};

export default SectionHeader;
