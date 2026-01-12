import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative container mx-auto overflow-hidden px-6">
      <div
        style={{
          backgroundImage: "url('/images/hero-section.png')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
        className="flex min-h-[calc(100vh-10rem)] items-center justify-center rounded-lg border border-white/10 bg-[#0a0a0a]"
      >
        {/* Content */}
        <div className="relative z-10 container px-4 py-20 lg:px-8">
          <div className="mx-auto max-w-4xl">
            {/* Main Heading */}
            <h1 className="mb-10 text-center text-5xl leading-18 font-normal text-white sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="block">Cloud Data Modernization</span>
            </h1>

            {/* Subheading */}
            <p className="mx-auto mb-8 max-w-4xl text-center text-lg leading-relaxed text-white sm:text-base md:text-lg">
              Transform{" "}
              <span className="text-blue-400">legacy data infrastructures</span>{" "}
              into{" "}
              <span className="text-orange-400">
                agile, scalable cloud ecosystems
              </span>{" "}
              leveraging <span className="text-blue-400">modern platforms</span>{" "}
              for{" "}
              <span className="text-orange-400">
                enhanced performance and cost efficiency
              </span>
              .
            </p>

            {/* CTA Button */}
            <div className="mb-4 flex justify-center">
              <Button
                size="sm"
                className="h-auto rounded-sm bg-[#DC2626] px-2.5 py-3 text-base text-white hover:bg-[#B91C1C]"
              >
                Book a Consultation
              </Button>
            </div>

            {/* Disclaimer */}
            <div className="flex items-center justify-center gap-2 text-white/80">
              <Check className="size-5 shrink-0 text-white/80" />
              <span className="text-xs sm:text-sm">
                Strict NDA Protection. No Credit Card.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
