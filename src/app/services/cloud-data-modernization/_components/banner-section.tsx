import { AspectRatio } from "@/components/ui/aspect-ratio";
import Image from "next/image";
import React from "react";

type Props = {};

const BannerSection = (props: Props) => {
  return (
    <section id="banner" className="container mx-auto px-6 py-20">
      <div className="flex gap-1">
        <div
          style={{
            backgroundImage: `url(/images/cloud-drops.jpg)`,
            backgroundSize: "220% auto",
            backgroundPosition: "0% center",
            backgroundRepeat: "no-repeat",
          }}
          className="h-[400px] flex-1 bg-no-repeat"
        ></div>
        <div
          style={{
            backgroundImage: `url(/images/cloud-drops.jpg)`,
            backgroundSize: "220% auto",
            backgroundPosition: "50% center",
            backgroundRepeat: "no-repeat",
          }}
          className="h-[400px] flex-1 bg-no-repeat"
        ></div>
        <div
          style={{
            backgroundImage: `url(/images/cloud-drops.jpg)`,
            backgroundSize: "220% auto",
            backgroundPosition: "100% center",
            backgroundRepeat: "no-repeat",
          }}
          className="h-[400px] flex-1 bg-no-repeat"
        ></div>
      </div>
    </section>
  );
};

export default BannerSection;
