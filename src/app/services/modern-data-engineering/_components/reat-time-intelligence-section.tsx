import React from "react";
import Image from "next/image";
import { Shield, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

type Props = {};

const ReatTimeIntelligenceSection = (props: Props) => {
  const features = [
    {
      title: "Innovation",
      description: "Tools apgatiefmeistarie, hare & hestnut the cnnectees.",
      icon: <Shield className="size-12 text-orange-500" />,
    },
    {
      title: "Reliability",
      description: "Dovitudolenses vend",
      icon: <Shield className="size-12 text-orange-500" />,
    },
    {
      title: "Efficiency",
      description: "Rowenutele lineseversed orang londondv",
      icon: <Clock className="size-12 text-orange-500" />,
    },
  ];

  return (
    <section
      id="real-time-intelligence"
      className="relative z-[1000] container mx-auto bg-transparent py-20"
    >
      <div className="relative flex min-h-[500px] flex-row items-center overflow-hidden border border-white/20">
        {/* Image - Bigger, extending to the left */}
        <div
          className="relative h-[500px] w-[650px] overflow-hidden"
          style={{
            backgroundImage: "url('/images/reat-time-intelligence.png')",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        ></div>

        {/* Text Content - Starting where image ends (overlapping area) */}
        <div className="relative z-10 -ml-[150px] flex min-h-[500px] flex-1 items-center px-12">
          {/* Gradient overlay - Fading from background color to transparent */}
          <div
            className="absolute top-0 bottom-0 left-0 w-[150px]"
            style={{
              background:
                "linear-gradient(to left, rgba(10, 10, 10, 1) 0%, rgba(10, 10, 10, 0.9) 20%, rgba(10, 10, 10, 0.7) 40%, rgba(10, 10, 10, 0.4) 60%, rgba(10, 10, 10, 0.2) 80%, transparent 100%)",
            }}
          ></div>

          {/* Text content */}
          <div className="relative z-10 ml-10 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-white uppercase lg:text-5xl">
              Real-Time Intelligence
            </h2>
            <p className="text-base leading-relaxed text-white/90 lg:text-lg">
              Transform your data into actionable insights with real-time
              intelligence capabilities. Our advanced analytics platform
              processes millions of data points instantly, enabling you to make
              critical decisions based on up-to-the-moment information. From
              predictive analytics to instant reporting, experience the power of
              real-time data processing that drives your business forward.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-10 px-6 lg:px-16">
        {/* Feature Cards */}
        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="relative rounded-none border border-white/20 bg-transparent p-8 text-white"
            >
              <div className="flex flex-col items-center gap-6 text-center">
                <div className="flex items-center justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="text-base leading-relaxed text-white/90">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReatTimeIntelligenceSection;
